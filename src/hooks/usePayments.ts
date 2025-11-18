import { useState, useCallback } from 'react';
import { usePayment } from '@contexts/PaymentContext';
import { PaymentRequest, CreditCardData, CreditCardHolderInfo } from '@models/payment.model';

export const usePayments = () => {
  const { 
    paymentMethods, 
    paymentState, 
    processPayment, 
    checkPaymentStatus,
    clearPaymentState 
  } = usePayment();

  const [pollingInterval, setPollingInterval] = useState<NodeJS.Timeout | null>(null);

  const createPixPayment = useCallback(async (orderId: number, amount: number) => {
    const paymentRequest = new PaymentRequest(orderId, 'PIX', amount);
    return await processPayment(paymentRequest);
  }, [processPayment]);

  const createCreditCardPayment = useCallback(async (
    orderId: number, 
    amount: number,
    creditCard: CreditCardData,
    holderInfo: CreditCardHolderInfo
  ) => {
    const paymentRequest = new PaymentRequest(
      orderId, 
      'CREDIT_CARD', 
      amount, 
      creditCard, 
      holderInfo
    );

    return await processPayment(paymentRequest);
  }, [processPayment]);

  const startPaymentPolling = useCallback((paymentId: string, onStatusChange?: (status: string) => void) => {
    if (pollingInterval) {
      clearInterval(pollingInterval);
    }

    const interval = setInterval(async () => {
      try {
        const payment = await checkPaymentStatus(paymentId);
        onStatusChange?.(payment.status);
        
        if (payment.status === 'RECEIVED' || payment.status === 'CONFIRMED') {
          clearInterval(interval);
          setPollingInterval(null);
        }
      } catch (error) {
        console.error('Erro no polling:', error);
      }
    }, 3000);

    setPollingInterval(interval);
  }, [checkPaymentStatus, pollingInterval]);

  const stopPaymentPolling = useCallback(() => {
    if (pollingInterval) {
      clearInterval(pollingInterval);
      setPollingInterval(null);
    }
  }, [pollingInterval]);

  return {
    paymentMethods,
    paymentState,
    createPixPayment,
    createCreditCardPayment,
    startPaymentPolling,
    stopPaymentPolling,
    clearPaymentState,
  };
};