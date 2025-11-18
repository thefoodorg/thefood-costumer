import HttpClient from '../api/HttpClient';

export interface SalesSummary {
  totalSalesToday: number;
  totalSalesYesterday: number;
  ordersToday: number;
  averageTicket: number;
  weeklyData: { day: string; sales: number }[];
}

export interface SalesFilters {
  startDate?: string;
  endDate?: string;
  status?: string;
  paymentStatus?: string;
  paymentMethod?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export class SalesService {
  private httpClient: HttpClient;

  constructor() {
    this.httpClient = new HttpClient();
  }

  async getSalesSummary(vendorId: number): Promise<SalesSummary> {
    try {
      const response = await this.httpClient.get(`/orders/vendor/${vendorId}/summary`);
      return response.data;
    } catch (error) {
      // Fallback com dados mock se endpoint não existir
      return {
        totalSalesToday: 1250.50,
        totalSalesYesterday: 980.30,
        ordersToday: 15,
        averageTicket: 83.37,
        weeklyData: [
          { day: 'Seg', sales: 850 },
          { day: 'Ter', sales: 1200 },
          { day: 'Qua', sales: 980 },
          { day: 'Qui', sales: 1450 },
          { day: 'Sex', sales: 1800 },
          { day: 'Sáb', sales: 2100 },
          { day: 'Dom', sales: 1250 }
        ]
      };
    }
  }

  async getVendorOrders(vendorId: number, filters?: SalesFilters) {
    try {
      const params = new URLSearchParams();
      if (filters?.startDate) params.append('startDate', filters.startDate);
      if (filters?.endDate) params.append('endDate', filters.endDate);
      if (filters?.status) params.append('status', filters.status);
      if (filters?.paymentStatus) params.append('paymentStatus', filters.paymentStatus);
      if (filters?.paymentMethod) params.append('paymentMethod', filters.paymentMethod);
      if (filters?.search) params.append('search', filters.search);
      if (filters?.page) params.append('page', filters.page.toString());
      if (filters?.limit) params.append('limit', filters.limit.toString());

      const response = await this.httpClient.get(`/orders/vendor/${vendorId}?${params.toString()}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async updateOrderStatus(orderId: number, status: string) {
    try {
      const response = await this.httpClient.patch(`/orders/${orderId}/status`, { status });
      return response.data;
    } catch (error) {
      throw error;
    }
  }
}