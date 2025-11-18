import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  ActivityIndicator,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import HeaderComponent from '@components/Header';
import { SalesService } from '@service/SalesService';
import { OrderService } from '@service/OrderService';
import { Order } from '../../models/order.model';

interface RouteParams {
  orderId: string;
}

const SaleDetail = () => {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const { orderId } = route.params as RouteParams;
  
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const salesService = new SalesService();

  useEffect(() => {
    loadOrderDetail();
  }, [orderId]);

  const loadOrderDetail = async () => {
    try {
      setLoading(true);
      const orders = await OrderService.getOrders();
      const foundOrder = orders.find(o => o.id === orderId);
      setOrder(foundOrder || null);
    } catch (error) {
      console.error('Erro ao carregar detalhes:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (newStatus: string) => {
    if (!order) return;

    Alert.alert(
      'Confirmar Ação',
      `Deseja alterar o status para "${getStatusText(newStatus)}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar',
          onPress: async () => {
            try {
              setUpdating(true);
              await salesService.updateOrderStatus(parseInt(orderId), newStatus);
              setOrder(prev => prev ? { ...prev, status: newStatus as any } : null);
              Alert.alert('Sucesso', 'Status atualizado com sucesso!');
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível atualizar o status');
            } finally {
              setUpdating(false);
            }
          }
        }
      ]
    );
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
      case 'CREDIT_CARD': return 'Cartão de Crédito';
      case 'CASH': return 'Dinheiro';
      default: return method;
    }
  };

  const getAvailableActions = (currentStatus: string) => {
    switch (currentStatus) {
      case 'pending':
        return [
          { status: 'confirmed', label: 'Confirmar Pedido', icon: 'checkmark-circle', color: '#3B82F6' },
          { status: 'cancelled', label: 'Cancelar', icon: 'close-circle', color: '#EF4444' }
        ];
      case 'confirmed':
        return [
          { status: 'preparing', label: 'Iniciar Preparo', icon: 'restaurant', color: '#8B5CF6' }
        ];
      case 'preparing':
        return [
          { status: 'ready', label: 'Marcar como Pronto', icon: 'checkmark-done', color: '#10B981' }
        ];
      case 'ready':
        return [
          { status: 'delivered', label: 'Marcar como Entregue', icon: 'car', color: '#059669' }
        ];
      default:
        return [];
    }
  };

  const getTimelineSteps = (currentStatus: string) => {
    const steps = [
      { status: 'pending', label: 'Pedido Recebido', icon: 'receipt' },
      { status: 'confirmed', label: 'Confirmado', icon: 'checkmark-circle' },
      { status: 'preparing', label: 'Preparando', icon: 'restaurant' },
      { status: 'ready', label: 'Pronto', icon: 'checkmark-done' },
      { status: 'delivered', label: 'Entregue', icon: 'car' }
    ];

    const statusOrder = ['pending', 'confirmed', 'preparing', 'ready', 'delivered'];
    const currentIndex = statusOrder.indexOf(currentStatus);

    return steps.map((step, index) => ({
      ...step,
      completed: index <= currentIndex,
      active: index === currentIndex
    }));
  };

  if (loading) {
    return (
      <SafeAreaView className="flex-1" style={{ backgroundColor: colors.background }}>
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color={colors.primary} />
          <Text className="mt-4 text-gray-600">Carregando detalhes...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!order) {
    return (
      <SafeAreaView className="flex-1" style={{ backgroundColor: colors.background }}>
        <View className="px-4 pt-3">
          <HeaderComponent title="Detalhes da Venda" noBack={false} />
        </View>
        <View className="flex-1 justify-center items-center">
          <Text className="text-gray-500 text-lg">Pedido não encontrado</Text>
        </View>
      </SafeAreaView>
    );
  }

  const timelineSteps = getTimelineSteps(order.status);
  const availableActions = getAvailableActions(order.status);

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.background }}>
      <View className="px-4 pt-3">
        <HeaderComponent title={`Pedido #${order.id}`} noBack={false} />
      </View>

      <ScrollView className="flex-1 px-4 pt-4" showsVerticalScrollIndicator={false}>
        {/* Status Atual */}
        <View className="bg-white p-4 rounded-xl mb-4 border border-gray-100">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-gray-600 text-sm">Status Atual</Text>
              <Text 
                className="text-2xl font-bold mt-1"
                style={{ color: getStatusColor(order.status) }}
              >
                {getStatusText(order.status)}
              </Text>
            </View>
            <View 
              className="w-16 h-16 rounded-full items-center justify-center"
              style={{ backgroundColor: getStatusColor(order.status) + '20' }}
            >
              <Ionicons 
                name="receipt" 
                size={32} 
                color={getStatusColor(order.status)} 
              />
            </View>
          </View>
        </View>

        {/* Timeline do Pedido */}
        <View className="bg-white p-4 rounded-xl mb-4 border border-gray-100">
          <Text className="font-semibold text-gray-900 mb-4">Andamento do Pedido</Text>
          
          {timelineSteps.map((step, index) => (
            <View key={step.status} className="flex-row items-center mb-3">
              <View 
                className={`w-8 h-8 rounded-full items-center justify-center ${
                  step.completed ? 'bg-green-500' : step.active ? 'bg-blue-500' : 'bg-gray-300'
                }`}
              >
                <Ionicons 
                  name={step.icon as any} 
                  size={16} 
                  color="white" 
                />
              </View>
              <Text 
                className={`ml-3 ${
                  step.completed ? 'text-green-600 font-semibold' : 
                  step.active ? 'text-blue-600 font-semibold' : 'text-gray-500'
                }`}
              >
                {step.label}
              </Text>
            </View>
          ))}
        </View>

        {/* Informações do Cliente */}
        <View className="bg-white p-4 rounded-xl mb-4 border border-gray-100">
          <Text className="font-semibold text-gray-900 mb-3">Informações do Cliente</Text>
          <View className="space-y-2">
            <View className="flex-row">
              <Text className="text-gray-600 w-20">Nome:</Text>
              <Text className="text-gray-900 flex-1">Cliente Teste</Text>
            </View>
            <View className="flex-row">
              <Text className="text-gray-600 w-20">Telefone:</Text>
              <Text className="text-gray-900 flex-1">(11) 99999-9999</Text>
            </View>
            <View className="flex-row">
              <Text className="text-gray-600 w-20">Endereço:</Text>
              <Text className="text-gray-900 flex-1">Rua Exemplo, 123 - Bairro</Text>
            </View>
          </View>
        </View>

        {/* Itens do Pedido */}
        <View className="bg-white p-4 rounded-xl mb-4 border border-gray-100">
          <Text className="font-semibold text-gray-900 mb-3">Itens do Pedido</Text>
          
          {order.items.map((item, index) => (
            <View key={index} className="flex-row justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
              <View className="flex-1">
                <Text className="font-medium text-gray-900">{item.name}</Text>
                <Text className="text-gray-600 text-sm">Qtd: {item.quantity}</Text>
              </View>
              <Text className="font-semibold" style={{ color: colors.primary }}>
                R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
              </Text>
            </View>
          ))}
        </View>

        {/* Resumo Financeiro */}
        <View className="bg-white p-4 rounded-xl mb-4 border border-gray-100">
          <Text className="font-semibold text-gray-900 mb-3">Resumo Financeiro</Text>
          
          <View className="space-y-2">
            <View className="flex-row justify-between">
              <Text className="text-gray-600">Subtotal:</Text>
              <Text className="text-gray-900">R$ {(order.total * 0.85).toFixed(2).replace('.', ',')}</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-gray-600">Taxa de entrega:</Text>
              <Text className="text-gray-900">R$ {(order.total * 0.1).toFixed(2).replace('.', ',')}</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-gray-600">Taxa de serviço:</Text>
              <Text className="text-gray-900">R$ {(order.total * 0.05).toFixed(2).replace('.', ',')}</Text>
            </View>
            <View className="flex-row justify-between pt-2 border-t border-gray-200">
              <Text className="font-bold text-lg">Total:</Text>
              <Text className="font-bold text-lg" style={{ color: colors.primary }}>
                R$ {order.total.toFixed(2).replace('.', ',')}
              </Text>
            </View>
          </View>
        </View>

        {/* Forma de Pagamento */}
        <View className="bg-white p-4 rounded-xl mb-6 border border-gray-100">
          <Text className="font-semibold text-gray-900 mb-3">Forma de Pagamento</Text>
          <View className="flex-row items-center">
            <Ionicons 
              name={order.paymentMethod === 'PIX' ? 'qr-code' : order.paymentMethod === 'CREDIT_CARD' ? 'card' : 'cash'} 
              size={24} 
              color={colors.primary} 
            />
            <Text className="ml-3 text-gray-900 text-lg">
              {getPaymentMethodText(order.paymentMethod)}
            </Text>
          </View>
        </View>

        {/* Ações Disponíveis */}
        {availableActions.length > 0 && (
          <View className="mb-6">
            <Text className="font-semibold text-gray-900 mb-3">Ações Disponíveis</Text>
            {availableActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                className="bg-white p-4 rounded-xl mb-3 border border-gray-100"
                onPress={() => updateOrderStatus(action.status)}
                disabled={updating}
              >
                <View className="flex-row items-center justify-center">
                  {updating ? (
                    <ActivityIndicator color={action.color} />
                  ) : (
                    <>
                      <Ionicons name={action.icon as any} size={24} color={action.color} />
                      <Text className="ml-3 font-semibold text-lg" style={{ color: action.color }}>
                        {action.label}
                      </Text>
                    </>
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default SaleDetail;