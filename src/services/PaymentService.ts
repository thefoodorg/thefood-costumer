import HttpClient from "@api/HttpClient";
import { Payment, PaymentRequest } from "@models/payment.model";

class PaymentService {
  private http: HttpClient;

  constructor() {
    this.http = new HttpClient();
  }

  public async processPayment(paymentData: PaymentRequest): Promise<Payment> {
    try {
      console.log('🔄 [FRONTEND] Enviando dados de pagamento:', JSON.stringify(paymentData, null, 2));
      console.log('🔄 [FRONTEND] URL:', '/payments');
      
      const response = await this.http.post<any>("/payments", paymentData);
      console.log('✅ [FRONTEND] Resposta recebida:', response.data);
      
      const data = response.data;

      return new Payment(
        data.id,
        data.order_id,
        data.vendor_id,
        data.method,
        data.amount,
        data.status,
        data.created_at,
        data.asaas_payment_id,
        data.asaas_customer_id,
        data.pix_qr_code,
        data.pix_copy_paste
      );
    } catch (error: any) {
      console.error('🚨 [FRONTEND] Erro ao processar pagamento:', error);
      console.error('🚨 [FRONTEND] Status:', error.response?.status);
      console.error('🚨 [FRONTEND] Data:', error.response?.data);
      console.error('🚨 [FRONTEND] Headers:', error.response?.headers);
      throw error;
    }
  }

  public async getPaymentsByOrder(orderId: number): Promise<Payment[]> {
    try {
      const response = await this.http.get<any[]>(`/payments/order/${orderId}`);
      return response.data.map(
        (data) =>
          new Payment(
            data.id,
            data.order_id,
            data.vendor_id,
            data.method,
            data.amount,
            data.status,
            data.created_at,
            data.asaas_payment_id,
            data.asaas_customer_id,
            data.pix_qr_code,
            data.pix_copy_paste
          )
      );
    } catch (error) {
      console.error("Erro ao buscar pagamentos do pedido:", error);
      throw error;
    }
  }

  public async checkPaymentStatus(paymentId: string): Promise<Payment> {
    try {
      const response = await this.http.get<any>(
        `/payments/status/${paymentId}`
      );
      const data = response.data;

      return new Payment(
        data.id,
        data.order_id,
        data.vendor_id,
        data.method,
        data.amount,
        data.status,
        data.created_at,
        data.asaas_payment_id,
        data.asaas_customer_id,
        data.pix_qr_code,
        data.pix_copy_paste
      );
    } catch (error) {
      console.error("Erro ao verificar status do pagamento:", error);
      throw error;
    }
  }
}

export default PaymentService;
