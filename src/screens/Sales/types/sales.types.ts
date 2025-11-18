export interface SalesMetrics {
  totalSales: number;
  totalOrders: number;
  averageTicket: number;
  growthPercentage: number;
}

export interface SalesFilter {
  dateRange?: {
    start: Date;
    end: Date;
  };
  status?: OrderStatus[];
  paymentMethod?: PaymentMethod[];
  minValue?: number;
  maxValue?: number;
}

export type OrderStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'preparing' 
  | 'ready' 
  | 'delivered' 
  | 'cancelled';

export type PaymentMethod = 'PIX' | 'CREDIT_CARD' | 'CASH';

export interface TimelineStep {
  status: OrderStatus;
  label: string;
  icon: string;
  timestamp?: Date;
  completed: boolean;
  active: boolean;
}

export interface ActionButton {
  status: OrderStatus;
  label: string;
  icon: string;
  color: string;
  disabled?: boolean;
}