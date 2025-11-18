import { useState, useEffect } from 'react';
import { SalesService, SalesSummary, SalesFilters } from '../services/SalesService';
import { OrderService } from '../services/OrderService';
import { Order } from '../models/order.model';

export function useSales(vendorId?: number) {
  const [summary, setSummary] = useState<SalesSummary | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const salesService = new SalesService();

  const loadSummary = async () => {
    if (!vendorId) return;
    
    try {
      setLoading(true);
      setError(null);
      const summaryData = await salesService.getSalesSummary(vendorId);
      setSummary(summaryData);
    } catch (err) {
      setError('Erro ao carregar resumo de vendas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadOrders = async (filters?: SalesFilters) => {
    try {
      setLoading(true);
      setError(null);
      
      if (vendorId) {
        const ordersData = await salesService.getVendorOrders(vendorId, filters);
        setOrders(ordersData);
      } else {
        // Fallback para todos os pedidos do usuário
        const ordersData = await OrderService.getOrders();
        setOrders(ordersData);
      }
    } catch (err) {
      setError('Erro ao carregar pedidos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: number, status: string) => {
    try {
      await salesService.updateOrderStatus(orderId, status);
      
      // Atualizar ordem local
      setOrders(prevOrders => 
        prevOrders.map(order => 
          order.id === orderId.toString() 
            ? { ...order, status: status as any }
            : order
        )
      );
      
      return true;
    } catch (err) {
      setError('Erro ao atualizar status do pedido');
      console.error(err);
      return false;
    }
  };

  const refreshData = async (filters?: SalesFilters) => {
    await Promise.all([
      loadSummary(),
      loadOrders(filters)
    ]);
  };

  useEffect(() => {
    if (vendorId) {
      refreshData();
    }
  }, [vendorId]);

  return {
    summary,
    orders,
    loading,
    error,
    loadSummary,
    loadOrders,
    updateOrderStatus,
    refreshData,
  };
}