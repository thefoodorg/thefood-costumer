import HttpClient from "@api/HttpClient";

export interface OrderItem {
  product_id: number;
  quantity: number;
  price: number;
}

export interface CreateOrderRequest {
  vendor_id: number;
  items: OrderItem[];
  subtotal: number;
  delivery_fee: number;
  service_fee: number;
  total: number;
}

export interface Order {
  id: number;
  user_id: number;
  vendor_id: number;
  status: string;
  subtotal: number;
  service_fee: number;
  delivery_fee: number;
  total: number;
  created_at: string;
  updated_at: string;
}

class OrderService {
  private http: HttpClient;

  constructor() {
    this.http = new HttpClient();
  }

  public async create(orderData: CreateOrderRequest): Promise<Order> {
    try {
      const response = await this.http.post<Order>("/orders", orderData);
      return response.data;
    } catch (error) {
      console.error("Erro ao criar pedido:", error);
      throw error;
    }
  }

  public async getMyOrders(): Promise<Order[]> {
    try {
      const response = await this.http.get<Order[]>("/orders");
      return response.data;
    } catch (error) {
      console.error("Erro ao buscar pedidos:", error);
      throw error;
    }
  }

  public async getById(id: number): Promise<Order> {
    try {
      const response = await this.http.get<Order>(`/orders/${id}`);
      return response.data;
    } catch (error) {
      console.error("Erro ao buscar pedido:", error);
      throw error;
    }
  }
}

export default OrderService;