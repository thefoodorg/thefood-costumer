import AsyncStorage from '@react-native-async-storage/async-storage';
import { Order, OrderItem, OrderStatus } from '../models/order.model';
import HttpClient from '../api/HttpClient';

const ORDERS_STORAGE_KEY = '@orders';
const httpClient = new HttpClient();

export class OrderService {
  // AsyncStorage methods
  static async saveOrdersLocally(orders: Order[]): Promise<void> {
    try {
      await AsyncStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch (error) {
      // Silent error
    }
  }

  static async getOrdersLocally(): Promise<Order[]> {
    try {
      const ordersJson = await AsyncStorage.getItem(ORDERS_STORAGE_KEY);
      if (ordersJson) {
        const orders = JSON.parse(ordersJson);
        return orders.map((order: any) => new Order(
          order.id,
          new Date(order.date),
          order.restaurant,
          order.image,
          order.status,
          order.estimatedTime,
          order.items.map((item: any) => new OrderItem(
            item.id,
            item.name,
            item.quantity,
            item.price
          )),
          order.total,
          order.paymentMethod,
          order.pixCode,
          order.pixCopyPaste,
          order.pixExpirationDate ? new Date(order.pixExpirationDate) : undefined
        ));
      }
      return [];
    } catch (error) {
      return [];
    }
  }

  // API methods
  static async createOrder(orderData: any): Promise<Order> {
    try {
      const response = await httpClient.post('/orders', {
        vendor_id: orderData.vendor_id || 1,
        items: orderData.items.map(item => ({
          product_id: parseInt(item.id),
          quantity: item.quantity,
          price: item.price
        })),
        subtotal: orderData.total * 0.85, // Aproximação
        delivery_fee: orderData.total * 0.1,
        service_fee: orderData.total * 0.05,
        total: orderData.total,
        payment_method: orderData.paymentMethod,
        status: orderData.status
      });

      return new Order(
        response.data.id.toString(),
        new Date(response.data.created_at),
        orderData.restaurant,
        orderData.image,
        response.data.status,
        orderData.estimatedTime,
        orderData.items.map((item: any) => new OrderItem(
          item.id,
          item.name,
          item.quantity,
          item.price
        )),
        orderData.total,
        orderData.paymentMethod
      );
    } catch (error) {
      throw error;
    }
  }

  static async getOrders(): Promise<Order[]> {
    try {
      const response = await httpClient.get('/orders');
      return response.data.map((order: any) => {
        // Mapear status do backend para frontend
        let mappedStatus: OrderStatus = 'pending';
        switch (order.status) {
          case 'pending':
            mappedStatus = 'pending'; // Aguardando pagamento
            break;
          case 'paid':
            mappedStatus = 'paid'; // Pagamento aprovado
            break;
          case 'confirmed':
            mappedStatus = 'confirmed'; // Vendor confirmou
            break;
          case 'preparing':
            mappedStatus = 'preparing';
            break;
          case 'ready':
            mappedStatus = 'ready';
            break;
          case 'delivered':
            mappedStatus = 'delivered';
            break;
          case 'cancelled':
            mappedStatus = 'cancelled';
            break;
          default:
            mappedStatus = 'paid';
        }
        
        // Buscar dados PIX se for pagamento PIX
        let pixCode = undefined;
        let pixCopyPaste = undefined;
        let pixExpirationDate = undefined;
        
        if (order.payments && order.payments.length > 0) {
          const pixPayment = order.payments.find((p: any) => p.method === 'PIX');
          if (pixPayment) {
            pixCode = pixPayment.pix_qr_code;
            pixCopyPaste = pixPayment.pix_copy_paste;
            pixExpirationDate = pixPayment.expiration_date ? new Date(pixPayment.expiration_date) : undefined;
          }
        }
        
        return new Order(
          order.id.toString(),
          new Date(order.created_at),
          order.vendor?.name || 'Restaurante',
          order.vendor?.image || 'https://via.placeholder.com/60',
          mappedStatus,
          '30-45 min',
          (order.order_items || order.items || []).map((item: any) => new OrderItem(
            item.product_id?.toString() || item.id?.toString() || 'unknown',
            item.product?.name || item.name || 'Produto',
            item.quantity || 1,
            Number(item.price) || 0
          )),
          Number(order.total) || 0,
          order.payment_method || 'PIX',
          pixCode,
          pixCopyPaste,
          pixExpirationDate
        );
      });
    } catch (error) {
      return [];
    }
  }

  static async updateOrderStatus(orderId: string, status: Order['status']): Promise<void> {
    try {
      await httpClient.patch(`/orders/${orderId}/status`, { status });
    } catch (error) {
      throw error;
    }
  }
}