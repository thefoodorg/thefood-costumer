import HttpClient from "@api/HttpClient";

export interface PaymentRequest {
  order_id: number;
  method: 'PIX' | 'CARD' | 'CASH';
  amount: number;
}

export interface Payment {
  id: number;
  order_id: number;
  method: string;
  amount: number;
  status: string;
  created_at: string;
}

class PaymentService {
  private http: HttpClient;

  constructor() {
    this.http = new HttpClient();
  }

  public async processPayment(paymentData: PaymentRequest): Promise<Payment> {
    try {
      const response = await this.http.post<Payment>("/payments", paymentData);
      return response.data;
    } catch (error) {
      console.error("Erro ao processar pagamento:", error);
      throw error;
    }
  }

  public async getPaymentsByOrder(orderId: number): Promise<Payment[]> {
    try {
      const response = await this.http.get<Payment[]>(`/payments/order/${orderId}`);
      return response.data;
    } catch (error) {
      console.error("Erro ao buscar pagamentos do pedido:", error);
      throw error;
    }
  }
}

export default PaymentService;