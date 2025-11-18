import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { AppState } from 'react-native';
import env from '../config/env';

interface UseSocketConnectionProps {
  userId?: string;
  enabled?: boolean;
}

export const useSocketConnection = ({ userId, enabled = true }: UseSocketConnectionProps) => {
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout>();

  const connect = () => {
    if (!userId || !enabled) return;
    
    if (socketRef.current?.connected) {
      console.log('🔌 Socket já conectado para userId:', userId);
      return;
    }

    console.log('🔄 Conectando socket para userId:', userId);
    console.log('🔗 URL:', env.API_URL);

    socketRef.current = io(env.API_URL, {
      auth: { userId },
      transports: ['polling', 'websocket'],
      timeout: 20000,
      forceNew: false,
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    const socket = socketRef.current;

    socket.on('connect', () => {
      setIsConnected(true);
      console.log('✅ Socket conectado:', socket.id);
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    });

    socket.on('connect_error', (error) => {
      setIsConnected(false);
      console.log('🚨 Erro de conexão socket:', error.message);
      
      // Tentar reconectar após 3 segundos
      reconnectTimeoutRef.current = setTimeout(() => {
        console.log('🔄 Tentando reconectar...');
        socket.connect();
      }, 3000);
    });

    socket.on('disconnect', (reason) => {
      setIsConnected(false);
      console.log('❌ Socket desconectado:', reason);
    });
  };

  const disconnect = () => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
    }
    
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
      setIsConnected(false);
    }
  };

  useEffect(() => {
    if (userId && enabled) {
      connect();
    }

    // Gerenciar estado do app
    const handleAppStateChange = (nextAppState: string) => {
      if (nextAppState === 'background' && socketRef.current?.connected) {
        console.log('📱 App em background - mantendo conexão');
      } else if (nextAppState === 'active' && userId && !socketRef.current?.connected) {
        console.log('📱 App ativo - reconectando socket');
        connect();
      }
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription?.remove();
      disconnect();
    };
  }, [userId, enabled]);

  const joinOrderRoom = (orderId: string) => {
    if (socketRef.current?.connected) {
      socketRef.current.emit('order:join', orderId);
      console.log(`🏠 Entrou na sala do pedido #${orderId}`);
    }
  };

  const leaveOrderRoom = (orderId: string) => {
    if (socketRef.current?.connected) {
      socketRef.current.emit('order:leave', orderId);
      console.log(`🚪 Saiu da sala do pedido #${orderId}`);
    }
  };

  const on = (event: string, callback: (...args: any[]) => void) => {
    socketRef.current?.on(event, callback);
  };

  const off = (event: string) => {
    socketRef.current?.off(event);
  };

  return {
    socket: socketRef.current,
    isConnected,
    connect,
    disconnect,
    joinOrderRoom,
    leaveOrderRoom,
    on,
    off,
  };
};