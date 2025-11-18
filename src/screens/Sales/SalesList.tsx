import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  ActivityIndicator,
  TextInput,
  Modal
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import HeaderComponent from '@components/Header';
import { SalesService, SalesFilters } from '@service/SalesService';
import { OrderService } from '@service/OrderService';
import { Order } from '../../models/order.model';

const SalesList = () => {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<SalesFilters>({});

  const salesService = new SalesService();

  useEffect(() => {
    loadOrders();
  }, [filters]);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const ordersData = await OrderService.getOrders();
      
      // Aplicar filtros localmente (idealmente seria no backend)
      let filteredOrders = ordersData;
      
      if (searchText) {
        filteredOrders = filteredOrders.filter(order => 
          order.id.toLowerCase().includes(searchText.toLowerCase()) ||
          order.restaurant.toLowerCase().includes(searchText.toLowerCase())
        );
      }
      
      if (filters.status) {
        filteredOrders = filteredOrders.filter(order => order.status === filters.status);
      }
      
      if (filters.paymentMethod) {
        filteredOrders = filteredOrders.filter(order => order.paymentMethod === filters.paymentMethod);
      }
      
      setOrders(filteredOrders);
    } catch (error) {
      console.error('Erro ao carregar pedidos:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadOrders();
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

  const getPaymentMethodText = (method: string) => {
    switch (method) {
      case 'PIX': return 'PIX';
      case 'CREDIT_CARD': return 'Cartão';
      case 'CASH': return 'Dinheiro';
      default: return method;
    }
  };

  const renderOrderItem = ({ item }: { item: Order }) => (
    <TouchableOpacity 
      className="bg-white p-4 rounded-xl mb-3 border border-gray-100"
      onPress={() => (navigation as any).navigate('SaleDetail', { orderId: item.id })}
    >
      <View className="flex-row justify-between items-start mb-3">
        <View className="flex-1">
          <Text className="font-semibold text-gray-900 text-lg">Pedido #{item.id}</Text>
          <Text className="text-gray-600">{item.restaurant}</Text>
          <Text className="text-gray-500 text-sm mt-1">
            {item.date.toLocaleDateString('pt-BR')} às {item.date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
        <View className="items-end">
          <Text className="font-bold text-xl" style={{ color: colors.primary }}>
            R$ {item.total.toFixed(2).replace('.', ',')}
          </Text>
          <Text className="text-gray-600 text-sm mt-1">
            {getPaymentMethodText(item.paymentMethod)}
          </Text>
        </View>
      </View>

      <View className="flex-row justify-between items-center">
        <View 
          className="px-3 py-2 rounded-full"
          style={{ backgroundColor: getStatusColor(item.status) + '20' }}
        >
          <Text 
            className="text-sm font-medium"
            style={{ color: getStatusColor(item.status) }}
          >
            {getStatusText(item.status)}
          </Text>
        </View>
        
        <View className="flex-row items-center">
          <Text className="text-gray-500 text-sm mr-2">
            {item.items.length} {item.items.length === 1 ? 'item' : 'itens'}
          </Text>
          <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
        </View>
      </View>
    </TouchableOpacity>
  );

  const FilterModal = () => (
    <Modal
      visible={showFilters}
      transparent
      animationType="slide"
      onRequestClose={() => setShowFilters(false)}
    >
      <View className="flex-1 justify-end bg-black/50">
        <View className="bg-white rounded-t-3xl p-6">
          <View className="flex-row justify-between items-center mb-6">
            <Text className="text-xl font-bold">Filtros</Text>
            <TouchableOpacity onPress={() => setShowFilters(false)}>
              <Ionicons name="close" size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          <Text className="font-semibold mb-3">Status do Pedido</Text>
          <View className="flex-row flex-wrap mb-6">
            {['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'].map(status => (
              <TouchableOpacity
                key={status}
                className={`px-4 py-2 rounded-full mr-2 mb-2 ${filters.status === status ? 'bg-blue-100' : 'bg-gray-100'}`}
                onPress={() => setFilters(prev => ({ ...prev, status: prev.status === status ? undefined : status }))}
              >
                <Text className={filters.status === status ? 'text-blue-600' : 'text-gray-600'}>
                  {getStatusText(status)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text className="font-semibold mb-3">Forma de Pagamento</Text>
          <View className="flex-row flex-wrap mb-6">
            {['PIX', 'CREDIT_CARD', 'CASH'].map(method => (
              <TouchableOpacity
                key={method}
                className={`px-4 py-2 rounded-full mr-2 mb-2 ${filters.paymentMethod === method ? 'bg-blue-100' : 'bg-gray-100'}`}
                onPress={() => setFilters(prev => ({ ...prev, paymentMethod: prev.paymentMethod === method ? undefined : method }))}
              >
                <Text className={filters.paymentMethod === method ? 'text-blue-600' : 'text-gray-600'}>
                  {getPaymentMethodText(method)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View className="flex-row space-x-3">
            <TouchableOpacity
              className="flex-1 py-3 rounded-xl border border-gray-300"
              onPress={() => {
                setFilters({});
                setShowFilters(false);
              }}
            >
              <Text className="text-center text-gray-600 font-semibold">Limpar</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              className="flex-1 py-3 rounded-xl"
              style={{ backgroundColor: colors.primary }}
              onPress={() => setShowFilters(false)}
            >
              <Text className="text-center text-white font-semibold">Aplicar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.background }}>
      <View className="px-4 pt-3">
        <HeaderComponent title="Histórico de Vendas" noBack={false} />
      </View>

      {/* Barra de Pesquisa e Filtros */}
      <View className="px-4 py-4">
        <View className="flex-row space-x-3">
          <View className="flex-1 bg-white rounded-xl px-4 py-3 border border-gray-200">
            <TextInput
              placeholder="Buscar por pedido ou cliente..."
              value={searchText}
              onChangeText={setSearchText}
              onSubmitEditing={loadOrders}
              className="text-gray-900"
            />
          </View>
          
          <TouchableOpacity
            className="bg-white rounded-xl px-4 py-3 border border-gray-200"
            onPress={() => setShowFilters(true)}
          >
            <Ionicons name="filter" size={20} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Lista de Pedidos */}
      <View className="flex-1 px-4">
        {loading ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color={colors.primary} />
            <Text className="mt-4 text-gray-600">Carregando vendas...</Text>
          </View>
        ) : (
          <FlatList
            data={orders}
            renderItem={renderOrderItem}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            refreshing={refreshing}
            onRefresh={onRefresh}
            contentContainerStyle={{ paddingBottom: 20 }}
            ListEmptyComponent={
              <View className="flex-1 justify-center items-center py-20">
                <Ionicons name="receipt-outline" size={64} color="#9CA3AF" />
                <Text className="text-gray-500 text-lg mt-4">Nenhuma venda encontrada</Text>
                <Text className="text-gray-400 text-center mt-2">
                  Tente ajustar os filtros ou aguarde novos pedidos
                </Text>
              </View>
            }
          />
        )}
      </View>

      <FilterModal />
    </SafeAreaView>
  );
};

export default SalesList;