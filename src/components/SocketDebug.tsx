import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useSocketConnection } from '../hooks/useSocketConnection';
import { useAuth } from '../contexts/AuthContext';

export const SocketDebug = () => {
  const { user } = useAuth();
  const { isConnected, connect, disconnect } = useSocketConnection({
    userId: user?.id?.toString(),
    enabled: true,
  });

  return (
    <View className="p-4 m-4 bg-white rounded-lg border">
      <Text className="text-lg font-bold mb-2">Socket Debug</Text>
      <Text className="mb-2">
        Status: {isConnected ? '🟢 Conectado' : '🔴 Desconectado'}
      </Text>
      <Text className="mb-2">
        User ID: {user?.id || 'Não logado'}
      </Text>
      
      <View className="flex-row gap-2">
        <TouchableOpacity 
          onPress={connect}
          className="bg-green-500 px-4 py-2 rounded"
        >
          <Text className="text-white">Conectar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          onPress={disconnect}
          className="bg-red-500 px-4 py-2 rounded"
        >
          <Text className="text-white">Desconectar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};