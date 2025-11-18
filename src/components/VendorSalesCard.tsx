import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

interface VendorSalesCardProps {
  isVendor: boolean;
  todaySales?: number;
  todayOrders?: number;
}

const VendorSalesCard: React.FC<VendorSalesCardProps> = ({ 
  isVendor, 
  todaySales = 0, 
  todayOrders = 0 
}) => {
  const { colors } = useTheme();
  const navigation = useNavigation();

  if (!isVendor) return null;

  return (
    <TouchableOpacity
      className="bg-white p-4 rounded-xl mx-4 mb-4 border border-gray-100"
      onPress={() => (navigation as any).navigate('SalesDashboard')}
    >
      <View className="flex-row items-center justify-between mb-3">
        <View>
          <Text className="text-gray-600 text-sm">Painel do Restaurante</Text>
          <Text className="font-bold text-lg text-gray-900">Vendas de Hoje</Text>
        </View>
        <View 
          className="w-12 h-12 rounded-full items-center justify-center"
          style={{ backgroundColor: colors.primary + '20' }}
        >
          <Ionicons name="analytics" size={24} color={colors.primary} />
        </View>
      </View>

      <View className="flex-row justify-between">
        <View className="flex-1">
          <Text className="text-2xl font-bold" style={{ color: colors.primary }}>
            R$ {todaySales.toFixed(2).replace('.', ',')}
          </Text>
          <Text className="text-gray-500 text-sm">Faturamento</Text>
        </View>
        
        <View className="flex-1 items-end">
          <Text className="text-2xl font-bold" style={{ color: colors.primary }}>
            {todayOrders}
          </Text>
          <Text className="text-gray-500 text-sm">Pedidos</Text>
        </View>
      </View>

      <View className="flex-row items-center justify-center mt-3 pt-3 border-t border-gray-100">
        <Text className="text-gray-600 mr-2">Ver dashboard completo</Text>
        <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
      </View>
    </TouchableOpacity>
  );
};

export default VendorSalesCard;