export class OrderItem {
  constructor(
    public id: string,
    public name: string,
    public quantity: number,
    public price: number
  ) {}

  getTotal(): number {
    return this.quantity * this.price;
  }

  getFormattedPrice(): string {
    return `R$ ${this.price.toFixed(2).replace(".", ",")}`;
  }

  getFormattedTotal(): string {
    return `R$ ${this.getTotal().toFixed(2).replace(".", ",")}`;
  }
}

export type OrderStatus =
  | "paid"
  | "confirmed"
  | "preparing"
  | "ready"
  | "delivered"
  | "cancelled"
  | "pending";

export class Order {
  constructor(
    public id: string,
    public date: Date,
    public restaurant: string,
    public image: string,
    public status: OrderStatus,
    public estimatedTime: string,
    public items: OrderItem[],
    public total: number,
    public paymentMethod: string,
    public pixCode?: string,
    public pixCopyPaste?: string,
    public pixExpirationDate?: Date
  ) {}

  getFormattedTotal(): string {
    return `R$ ${this.total.toFixed(2).replace(".", ",")}`;
  }

  getFormattedDate(): string {
    // Garantir que a data seja exibida no horário de Brasília
    const date = new Date(this.date);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "America/Sao_Paulo",
    });
  }

  getTotalItems(): number {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  isPixPayment(): boolean {
    return this.paymentMethod === "PIX";
  }

  isCancelled(): boolean {
    return this.status === "cancelled";
  }

  isDelivered(): boolean {
    return this.status === "delivered";
  }

  isInProgress(): boolean {
    return !this.isCancelled() && !this.isDelivered();
  }

  getStatusText(): string {
    const statusMap = {
      pending: "Aguardando Pagamento",
      paid: "Pagamento Aprovado",
      confirmed: "Confirmado",
      preparing: "Em preparo",
      ready: "Pronto",
      delivered: "Entregue",
      cancelled: "Cancelado",
    };
    return statusMap[this.status] || this.status;
  }

  // Calcular tempo restante para PIX usando data de expiração real
  getPixTimeLeftInSeconds(): number {
    if (!this.isPixPayment() || this.status !== "pending") return 0;

    // Usar data de expiração do backend se disponível
    if (this.pixExpirationDate) {
      const now = new Date();
      const expirationTime = new Date(this.pixExpirationDate);
      const remainingMs = expirationTime.getTime() - now.getTime();
      const remainingSeconds = Math.floor(remainingMs / 1000);
      
      return Math.max(0, remainingSeconds);
    }

    // Fallback: sempre retornar 5 minutos se não há data de expiração
    return 300; // 5 minutos fixos
  }

  isPixExpired(): boolean {
    return this.isPixPayment() && this.getPixTimeLeftInSeconds() <= 0;
  }
}
