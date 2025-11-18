import { useState, useEffect } from "react";
import { OrderService } from "@service/OrderService";
import { Order } from "@models/order.model";

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // OrderService uses static methods

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await OrderService.getOrders();
      setOrders(data);
    } catch (err) {
      setError("Erro ao carregar pedidos");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const createOrder = async (orderData: any) => {
    try {
      const newOrder = await OrderService.createOrder(orderData);
      setOrders((prev) => [newOrder, ...prev]);
      return { success: true, order: newOrder };
    } catch (err) {
      console.error("Erro ao criar pedido:", err);
      return { success: false, error: err };
    }
  };

  const getOrderById = async (id: number) => {
    try {
      // OrderService doesn't have getById method
      throw new Error('Method not implemented');
    } catch (err) {
      console.error("Erro ao buscar pedido:", err);
      throw err;
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return {
    orders,
    loading,
    error,
    refetch: fetchOrders,
    createOrder,
    getOrderById,
  };
};
