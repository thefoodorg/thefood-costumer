import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';
import PaymentService from "@service/PaymentService";
import { Payment, PaymentRequest } from "@models/payment.model";

interface PaymentMethodData {
  id: number;
  type: string;
  title: string;
  details: string;
  cardNumber?: string;
  icon: any;
  selected: boolean;
}

interface PaymentState {
  loading: boolean;
  error: string | null;
  currentPayment: Payment | null;
}

interface PaymentContextType {
  paymentMethods: PaymentMethodData[];
  paymentState: PaymentState;
  addCard: (cardData: {
    cardNumber: string;
    cardName: string;
    expiryDate: string;
  }) => void;
  selectMethod: (selectedId: number) => void;
  removeCard: (cardId: number) => void;
  processPayment: (paymentRequest: PaymentRequest) => Promise<Payment>;
  checkPaymentStatus: (paymentId: string) => Promise<Payment>;
  clearPaymentState: () => void;
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined);

const STORAGE_KEY = '@payment_methods';

const defaultMethods: PaymentMethodData[] = [
  {
    id: 3,
    type: "pix",
    title: "PIX",
    details: "Pagamento instantâneo",
    icon: null,
    selected: true,
  },
  {
    id: 4,
    type: "cash",
    title: "Dinheiro",
    details: "Pagamento na entrega",
    icon: null,
    selected: false,
  },
];

export const PaymentProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodData[]>(defaultMethods);

  const [paymentState, setPaymentState] = useState<PaymentState>({
    loading: false,
    error: null,
    currentPayment: null,
  });

  const paymentService = new PaymentService();

  // Carregar métodos salvos do AsyncStorage
  useEffect(() => {
    loadPaymentMethods();
  }, []);

  const loadPaymentMethods = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) {
        const savedMethods = JSON.parse(saved);
        setPaymentMethods(savedMethods);
      }
    } catch (error) {
      console.error('Erro ao carregar métodos de pagamento:', error);
    }
  };

  const savePaymentMethods = async (methods: PaymentMethodData[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(methods));
    } catch (error) {
      console.error('Erro ao salvar métodos de pagamento:', error);
    }
  };

  const addCard = (cardData: {
    cardNumber: string;
    cardName: string;
    expiryDate: string;
  }) => {
    const newCard: PaymentMethodData = {
      id: Date.now(),
      type: "credit",
      title: `Cartão ${cardData.cardName.split(" ")[0]}`,
      details: `**** **** **** ${cardData.cardNumber.slice(-4)}`,
      cardNumber: cardData.cardNumber,
      icon: null,
      selected: false,
    };

    setPaymentMethods((prev) => {
      const updated = [newCard, ...prev];
      savePaymentMethods(updated);
      return updated;
    });
  };

  const selectMethod = (selectedId: number) => {
    setPaymentMethods((prev) => {
      const updated = prev.map((method) => ({
        ...method,
        selected: method.id === selectedId,
      }));
      savePaymentMethods(updated);
      return updated;
    });
  };

  const removeCard = (cardId: number) => {
    setPaymentMethods((prev) => {
      const updated = prev.filter((method) => method.id !== cardId);
      savePaymentMethods(updated);
      return updated;
    });
  };

  const processPayment = async (
    paymentRequest: PaymentRequest
  ): Promise<Payment> => {
    setPaymentState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const payment = await paymentService.processPayment(paymentRequest);
      setPaymentState((prev) => ({
        ...prev,
        loading: false,
        currentPayment: payment,
      }));
      return payment;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Erro ao processar pagamento";
      setPaymentState((prev) => ({
        ...prev,
        loading: false,
        error: errorMessage,
      }));
      throw error;
    }
  };

  const checkPaymentStatus = async (paymentId: string): Promise<Payment> => {
    try {
      const payment = await paymentService.checkPaymentStatus(paymentId);
      setPaymentState((prev) => ({ ...prev, currentPayment: payment }));
      return payment;
    } catch (error) {
      console.error("Erro ao verificar status:", error);
      throw error;
    }
  };

  const clearPaymentState = () => {
    setPaymentState({
      loading: false,
      error: null,
      currentPayment: null,
    });
  };

  return (
    <PaymentContext.Provider
      value={{
        paymentMethods,
        paymentState,
        addCard,
        selectMethod,
        removeCard,
        processPayment,
        checkPaymentStatus,
        clearPaymentState,
      }}
    >
      {children}
    </PaymentContext.Provider>
  );
};

export const usePayment = () => {
  const context = useContext(PaymentContext);
  if (!context) {
    throw new Error("usePayment must be used within PaymentProvider");
  }
  return context;
};
