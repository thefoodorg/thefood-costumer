import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { OrderService } from "../services/OrderService";
import { Order, OrderItem, OrderStatus } from "../models/order.model";
import { useSocket } from "../hooks/useSocket";
import { useAuth } from "./AuthContext";

export { Order, OrderItem, OrderStatus };

interface OrderContextType {
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updateOrderStatusImmediate: (orderId: string, status: OrderStatus) => void;
  loadOrders: () => Promise<void>;
  syncWithAPI: () => Promise<void>;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider = ({ children }: { children: ReactNode }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const { user } = useAuth();

  // Atualizar status localmente (chamado pelo Socket.IO)
  const updateOrderStatusLocally = (orderId: number, status: string) => {
    console.log('🔄 [ORDER_CONTEXT] Atualizando pedido localmente:', orderId, status);
    console.log('🔄 [ORDER_CONTEXT] Pedidos atuais:', orders.map(o => ({ id: o.id, status: o.status })));
    
    setOrders((prev) => {
      const updated = prev.map((order) => {
        if (order.id === orderId.toString()) {
          console.log('✅ [ORDER_CONTEXT] Pedido encontrado! Atualizando de', order.status, 'para', status);
          return new Order(
            order.id,
            order.date,
            order.restaurant,
            order.image,
            status as OrderStatus,
            order.estimatedTime,
            order.items,
            order.total,
            order.paymentMethod,
            order.pixCode,
            order.pixCopyPaste,
            order.pixExpirationDate
          );
        }
        return order;
      });
      console.log('✅ [ORDER_CONTEXT] Pedidos após atualização:', updated.map(o => ({ id: o.id, status: o.status })));
      return updated;
    });
  };

  // Socket.IO para atualizações em tempo real
  const { isConnected, joinOrderRoom, leaveOrderRoom } = useSocket({
    userId: user?.id?.toString(),
    onOrderStatusUpdate: (orderId: number, status: string) => {
      console.log('🔔 [ORDER_CONTEXT] Socket: Order status update', orderId, status);
      updateOrderStatusLocally(orderId, status);
    },
    onPixPaymentConfirmed: (orderId: number) => {
      console.log('🔔 [ORDER_CONTEXT] Socket: PIX confirmed', orderId);
      updateOrderStatusLocally(orderId, "paid");
    },
    onPixExpired: (orderId: number) => {
      console.log('🔔 [ORDER_CONTEXT] Socket: PIX expired', orderId);
      updateOrderStatusLocally(orderId, "cancelled");
    },
    enabled: !!user?.id,
  });

  // Entrar nas salas dos pedidos em andamento quando conectar
  useEffect(() => {
    if (isConnected && orders.length > 0) {
      const ongoingOrders = orders.filter(order => 
        order.status !== "delivered" && order.status !== "cancelled"
      );
      
      ongoingOrders.forEach(order => {
        console.log('🏠 [ORDER_CONTEXT] Entrando na sala do pedido:', order.id);
        joinOrderRoom(parseInt(order.id));
      });
    }
  }, [isConnected, orders, joinOrderRoom]);

  // Log do status da conexão
  useEffect(() => {
    console.log('🔌 [ORDER_CONTEXT] Socket status - Connected:', isConnected, 'UserId:', user?.id);
  }, [isConnected, user?.id]);

  // Load orders from AsyncStorage on app start
  useEffect(() => {
    loadOrders();
  }, []);

  // Save to AsyncStorage whenever orders change
  useEffect(() => {
    if (orders.length > 0) {
      OrderService.saveOrdersLocally(orders);
    }
  }, [orders]);

  const loadOrders = async () => {
    try {
      const localOrders = await OrderService.getOrdersLocally();
      setOrders(localOrders);
    } catch (error) {
      console.error("Erro ao carregar pedidos:", error);
    }
  };

  const syncWithAPI = async () => {
    try {
      const apiOrders = await OrderService.getOrders();
      setOrders(apiOrders);
      await OrderService.saveOrdersLocally(apiOrders);
    } catch (error) {
      console.error("Erro ao sincronizar com API:", error);
    }
  };

  const addOrder = async (order: Order) => {
    try {
      // Add locally first
      setOrders((prev) => [order, ...prev]);

      // Try to sync with API
      await OrderService.createOrder(order);
    } catch (error) {
      console.error("Erro ao criar pedido na API:", error);
      // Keep local order even if API fails
    }
  };



  // Atualizar status via API (para ações manuais)
  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    try {
      await OrderService.updateOrderStatus(orderId, status);
      // Não atualizar localmente - aguardar Socket.IO
    } catch (error) {
      console.error("Erro ao atualizar status na API:", error);
    }
  };

  // Atualizar status imediatamente (para casos urgentes como expiração PIX)
  const updateOrderStatusImmediate = (orderId: string, status: OrderStatus) => {
    console.log('Updating order immediately:', orderId, status);
    updateOrderStatusLocally(orderId, status);
    // Também tentar atualizar na API
    updateOrderStatus(orderId, status);
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        addOrder,
        updateOrderStatus,
        updateOrderStatusImmediate,
        loadOrders,
        syncWithAPI,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrders must be used within OrderProvider");
  }
  return context;
};
