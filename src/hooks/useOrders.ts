import { useState, useEffect } from 'react';
import OrderService, { Order, CreateOrderRequest } from '@services/OrderService';

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const orderService = new OrderService();

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await orderService.getMyOrders();
      setOrders(data);
    } catch (err) {
      setError('Erro ao carregar pedidos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const createOrder = async (orderData: CreateOrderRequest) => {
    try {
      const newOrder = await orderService.create(orderData);
      setOrders(prev => [newOrder, ...prev]);
      return { success: true, order: newOrder };
    } catch (err) {
      console.error('Erro ao criar pedido:', err);
      return { success: false, error: err };
    }
  };

  const getOrderById = async (id: number) => {
    try {
      return await orderService.getById(id);
    } catch (err) {
      console.error('Erro ao buscar pedido:', err);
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