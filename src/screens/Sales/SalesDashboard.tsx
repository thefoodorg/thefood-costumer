import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  ActivityIndicator,
  FlatList 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import HeaderComponent from '@components/Header';
import { SalesService, SalesSummary } from '@service/SalesService';
import { OrderService } from '@service/OrderService';
import { Order } from '../../models/order.model';

const SalesDashboard = () => {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const [summary, setSummary] = useState<SalesSummary | null>(null);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const salesService = new SalesService();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      // TODO: Pegar vendorId do contexto/storage
      const vendorId = 1;
      
      const [summaryData, ordersData] = await Promise.all([
        salesService.getSalesSummary(vendorId),
        OrderService.getOrders()
      ]);
      
      setSummary(summaryData);
      setRecentOrders(ordersData.slice(0, 5)); // Últimos 5 pedidos
    } catch (error) {
      console.error('Erro ao carregar dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return '#F59E0B';
      case 'confirmed': return '#3B82F6';
      case 'preparing': return '#8B5CF6';
      case 'ready': return '#10B981';
      case 'delivered': return '#059669';
      case 'cancelled': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'Pendente';
      case 'confirmed': return 'Confirmado';
      case 'preparing': return 'Preparando';
      case 'ready': return 'Pronto';
      case 'delivered': return 'Entregue';
      case 'cancelled': return 'Cancelado';
      default: return status;
    }
  };

  const renderOrderItem = ({ item }: { item: Order }) => (
    <TouchableOpacity 
      className="bg-white p-4 rounded-xl mb-3 border border-gray-100"
      onPress={() => (navigation as any).navigate('SaleDetail', { orderId: item.id })}
    >
      <View className="flex-row justify-between items-start mb-2">
        <View className="flex-1">
          <Text className="font-semibold text-gray-900">Pedido #{item.id}</Text>
          <Text className="text-gray-600 text-sm">{item.restaurant}</Text>
        </View>
        <View className="items-end">
          <Text className="font-bold text-lg" style={{ color: colors.primary }}>
            R$ {item.total.toFixed(2).replace('.', ',')}
          </Text>
          <View 
            className="px-2 py-1 rounded-full mt-1"
            style={{ backgroundColor: getStatusColor(item.status) + '20' }}
          >
            <Text 
              className="text-xs font-medium"
              style={{ color: getStatusColor(item.status) }}
            >
              {getStatusText(item.status)}
            </Text>
          </View>
        </View>
      </View>
      <Text className="text-gray-500 text-xs">
        {item.date.toLocaleDateString('pt-BR')} às {item.date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
      </Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView className="flex-1" style={{ backgroundColor: colors.background }}>
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color={colors.primary} />
          <Text className="mt-4 text-gray-600">Carregando dados...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.background }}>
      <View className="px-4 pt-3">
        <HeaderComponent title="Dashboard de Vendas" />
      </View>

      <ScrollView className="flex-1 px-4 pt-4" showsVerticalScrollIndicator={false}>
        {/* Cards de Resumo */}
        <View className="flex-row justify-between mb-6">
          <View className="bg-white p-4 rounded-xl flex-1 mr-2 border border-gray-100">
            <Text className="text-gray-600 text-sm">Vendas Hoje</Text>
            <Text className="text-2xl font-bold mt-1" style={{ color: colors.primary }}>
              R$ {summary?.totalSalesToday.toFixed(2).replace('.', ',')}
            </Text>
            <View className="flex-row items-center mt-1">
              <Ionicons 
                name={summary && summary.totalSalesToday > summary.totalSalesYesterday ? "trending-up" : "trending-down"} 
                size={16} 
                color={summary && summary.totalSalesToday > summary.totalSalesYesterday ? "#10B981" : "#EF4444"} 
              />
              <Text className="text-xs ml-1 text-gray-500">vs ontem</Text>
            </View>
          </View>

          <View className="bg-white p-4 rounded-xl flex-1 ml-2 border border-gray-100">
            <Text className="text-gray-600 text-sm">Pedidos</Text>
            <Text className="text-2xl font-bold mt-1" style={{ color: colors.primary }}>
              {summary?.ordersToday}
            </Text>
            <Text className="text-xs text-gray-500 mt-1">hoje</Text>
          </View>
        </View>

        {/* Ticket Médio */}
        <View className="bg-white p-4 rounded-xl mb-6 border border-gray-100">
          <Text className="text-gray-600 text-sm">Ticket Médio</Text>
          <Text className="text-3xl font-bold mt-1" style={{ color: colors.primary }}>
            R$ {summary?.averageTicket.toFixed(2).replace('.', ',')}
          </Text>
        </View>

        {/* Gráfico Semanal Simples */}
        <View className="bg-white p-4 rounded-xl mb-6 border border-gray-100">
          <Text className="font-semibold text-gray-900 mb-4">Últimos 7 dias</Text>
          <View className="flex-row justify-between items-end h-20">
            {summary?.weeklyData.map((day, index) => {
              const maxSales = Math.max(...(summary?.weeklyData.map(d => d.sales) || [1]));
              const height = (day.sales / maxSales) * 60;
              
              return (
                <View key={index} className="items-center flex-1">
                  <View 
                    className="rounded-t-md mb-2"
                    style={{ 
                      height: height,
                      backgroundColor: colors.primary,
                      width: 20
                    }}
                  />
                  <Text className="text-xs text-gray-600">{day.day}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Pedidos Recentes */}
        <View className="bg-white p-4 rounded-xl mb-6 border border-gray-100">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="font-semibold text-gray-900">Pedidos Recentes</Text>
            <TouchableOpacity onPress={() => (navigation as any).navigate('SalesList')}>
              <Text style={{ color: colors.primary }}>Ver todos</Text>
            </TouchableOpacity>
          </View>
          
          {recentOrders.length === 0 ? (
            <Text className="text-gray-500 text-center py-4">Nenhum pedido encontrado</Text>
          ) : (
            <FlatList
              data={recentOrders}
              renderItem={renderOrderItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          )}
        </View>

        {/* Botão Ver Todas as Vendas */}
        <TouchableOpacity 
          className="rounded-xl py-4 mb-6"
          style={{ backgroundColor: colors.primary }}
          onPress={() => (navigation as any).navigate('SalesList')}
        >
          <Text className="text-white text-center font-semibold text-lg">
            Ver Todas as Vendas
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SalesDashboard;