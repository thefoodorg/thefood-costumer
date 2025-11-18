import { useState } from 'react';
import { PaymentMethod } from '@models/payment.model';

interface PaymentMethodData {
  id: number;
  type: string;
  title: string;
  details: string;
  cardNumber?: string;
  icon: any;
  selected: boolean;
}

export const usePaymentMethods = () => {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodData[]>([
    {
      id: 3,
      type: "pix",
      title: "PIX",
      details: "Pagamento instantâneo",
      icon: require('lucide-react-native').Smartphone,
      selected: true,
    },
    {
      id: 4,
      type: "cash",
      title: "Dinheiro",
      details: "Pagamento na entrega",
      icon: require('lucide-react-native').Banknote,
      selected: false,
    },
  ]);

  const addCard = (cardData: {
    cardNumber: string;
    cardName: string;
    expiryDate: string;
  }) => {
    const newCard: PaymentMethodData = {
      id: Date.now(),
      type: "credit",
      title: `Cartão ${cardData.cardName.split(' ')[0]}`,
      details: `**** **** **** ${cardData.cardNumber.slice(-4)}`,
      cardNumber: cardData.cardNumber,
      icon: require('lucide-react-native').CreditCard,
      selected: false,
    };

    setPaymentMethods(prev => [newCard, ...prev]);
  };

  const selectMethod = (selectedId: number) => {
    setPaymentMethods(prev => 
      prev.map(method => ({
        ...method,
        selected: method.id === selectedId
      }))
    );
  };

  return {
    paymentMethods,
    addCard,
    selectMethod,
  };
};