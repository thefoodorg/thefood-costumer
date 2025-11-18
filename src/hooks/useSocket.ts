import { useEffect } from 'react';
import { useSocketConnection } from './useSocketConnection';

interface UseSocketProps {
  userId?: string;
  onOrderStatusUpdate?: (orderId: number, status: string) => void;
  onPixPaymentConfirmed?: (orderId: number) => void;
  onPixExpired?: (orderId: number) => void;
  enabled?: boolean;
}

export const useSocket = ({
  userId,
  onOrderStatusUpdate,
  onPixPaymentConfirmed,
  onPixExpired,
  enabled = true,
}: UseSocketProps) => {
  const { socket, isConnected, joinOrderRoom: joinRoom, leaveOrderRoom: leaveRoom, on, off } = useSocketConnection({
    userId,
    enabled,
  });

  useEffect(() => {
    if (!socket || !isConnected) {
      console.log('🔍 Socket não disponível - socket:', !!socket, 'connected:', isConnected);
      return;
    }

    console.log('🎯 Registrando listeners de socket para userId:', userId);

    // Registrar listeners de eventos
    const handleOrderStatusUpdate = (data: { orderId: string; status: string }) => {
      console.log('📦 [SOCKET] Status do pedido atualizado:', data);
      console.log('📦 [SOCKET] Chamando callback onOrderStatusUpdate');
      onOrderStatusUpdate?.(parseInt(data.orderId), data.status);
    };

    const handlePixPaymentConfirmed = (data: { orderId: string }) => {
      console.log('💰 [SOCKET] Pagamento PIX confirmado:', data);
      console.log('💰 [SOCKET] Chamando callback onPixPaymentConfirmed');
      onPixPaymentConfirmed?.(parseInt(data.orderId));
    };

    const handlePixExpired = (data: { orderId: string }) => {
      console.log('⏰ [SOCKET] PIX expirado:', data);
      console.log('⏰ [SOCKET] Chamando callback onPixExpired');
      onPixExpired?.(parseInt(data.orderId));
    };

    on('order:status-updated', handleOrderStatusUpdate);
    on('payment:pix-confirmed', handlePixPaymentConfirmed);
    on('payment:pix-expired', handlePixExpired);

    console.log('✅ Listeners registrados com sucesso');

    return () => {
      console.log('🧹 Removendo listeners de socket');
      off('order:status-updated');
      off('payment:pix-confirmed');
      off('payment:pix-expired');
    };
  }, [socket, isConnected, onOrderStatusUpdate, onPixPaymentConfirmed, onPixExpired, userId]);

  const joinOrderRoom = (orderId: number) => {
    joinRoom(orderId.toString());
  };

  const leaveOrderRoom = (orderId: number) => {
    leaveRoom(orderId.toString());
  };

  return {
    socket,
    isConnected,
    joinOrderRoom,
    leaveOrderRoom,
  };
};