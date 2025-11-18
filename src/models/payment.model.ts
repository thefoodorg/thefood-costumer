export class PaymentMethod {
  constructor(
    public id: string,
    public type: "credit_card" | "debit_card" | "pix" | "cash",
    public title: string,
    public description?: string,
    public cardNumber?: string,
    public isDefault?: boolean
  ) {}

  getDisplayInfo(): string {
    if (this.type === 'credit_card' || this.type === 'debit_card') {
      return this.cardNumber ? `**** **** **** ${this.cardNumber.slice(-4)}` : this.description || '';
    }
    return this.description || '';
  }

  isPix(): boolean {
    return this.type === 'pix';
  }

  isCreditCard(): boolean {
    return this.type === 'credit_card';
  }
}

export class CreditCardData {
  constructor(
    public holderName: string,
    public number: string,
    public expiryMonth: string,
    public expiryYear: string,
    public ccv: string
  ) {}
}

export class CreditCardHolderInfo {
  constructor(
    public name: string,
    public email: string,
    public cpfCnpj: string,
    public postalCode: string,
    public addressNumber: string,
    public phone: string
  ) {}
}

export class PaymentRequest {
  constructor(
    public orderId: number,
    public method: "PIX" | "CREDIT_CARD",
    public amount: number,
    public creditCard?: CreditCardData,
    public creditCardHolderInfo?: CreditCardHolderInfo
  ) {}
}

export class Payment {
  constructor(
    public id: number,
    public order_id: number,
    public vendor_id: number,
    public method: string,
    public amount: number,
    public status: string,
    public created_at: string,
    public asaas_payment_id?: string,
    public asaas_customer_id?: string,
    public pix_qr_code?: string,
    public pix_copy_paste?: string
  ) {}

  getTimeLeftInSeconds(): number {
    if (this.method !== 'PIX') return 0;
    
    const createdAt = new Date(this.created_at);
    const now = new Date();
    const elapsedSeconds = Math.floor((now.getTime() - createdAt.getTime()) / 1000);
    const remainingSeconds = 300 - elapsedSeconds; // 5 minutos = 300 segundos
    
    return Math.max(0, remainingSeconds);
  }

  isExpired(): boolean {
    return this.getTimeLeftInSeconds() <= 0;
  }

  isPixPayment(): boolean {
    return this.method === 'PIX';
  }

  isCreditCardPayment(): boolean {
    return this.method === 'CREDIT_CARD';
  }

  isPending(): boolean {
    return this.status === 'PENDING';
  }

  isApproved(): boolean {
    return this.status === 'RECEIVED' || this.status === 'CONFIRMED';
  }
}
