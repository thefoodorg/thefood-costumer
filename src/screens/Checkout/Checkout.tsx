import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useCart } from '@hooks/useCart';
import { useOrders } from '@hooks/useOrders';
import PaymentService from '@services/PaymentService';

interface CheckoutProps {
  navigation: any;
}

const Checkout: React.FC<CheckoutProps> = ({ navigation }) => {
  const { items, getSubtotal, getVendorId, clearCart } = useCart();
  const { createOrder } = useOrders();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'PIX' | 'CARD' | 'CASH'>('PIX');

  const paymentService = new PaymentService();

  const subtotal = getSubtotal();
  const deliveryFee = 5.00; // Valor fixo por enquanto
  const serviceFee = subtotal * 0.05; // 5% de taxa de serviço
  const total = subtotal + deliveryFee + serviceFee;

  const handleCheckout = async () => {
    if (items.length === 0) {
      Alert.alert('Erro', 'Carrinho vazio');
      return;
    }

    const vendorId = getVendorId();
    if (!vendorId) {
      Alert.alert('Erro', 'Estabelecimento não encontrado');
      return;
    }

    setLoading(true);

    try {
      // Criar pedido
      const orderData = {
        vendor_id: vendorId,
        items: items.map(item => ({
          product_id: item.product.id,
          quantity: item.quantity,
          price: item.product.price,
        })),
        subtotal,
        delivery_fee: deliveryFee,
        service_fee: serviceFee,
        total,
      };

      const orderResult = await createOrder(orderData);

      if (!orderResult.success) {
        throw new Error('Erro ao criar pedido');
      }

      // Processar pagamento
      const paymentResult = await paymentService.processPayment({
        order_id: orderResult.order!.id,
        method: paymentMethod,
        amount: total,
      });

      // Limpar carrinho
      clearCart();

      Alert.alert(
        'Pedido realizado!',
        `Seu pedido #${orderResult.order!.id} foi criado com sucesso.`,
        [
          {
            text: 'Ver pedidos',
            onPress: () => navigation.navigate('Order'),
          },
        ]
      );

    } catch (error) {
      console.error('Erro no checkout:', error);
      Alert.alert('Erro', 'Não foi possível finalizar o pedido. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const PaymentMethodButton = ({ method, label }: { method: 'PIX' | 'CARD' | 'CASH', label: string }) => (
    <TouchableOpacity
      className={`p-4 rounded-lg border-2 mb-3 ${
        paymentMethod === method ? 'border-orange-500 bg-orange-50' : 'border-gray-200 bg-white'
      }`}
      onPress={() => setPaymentMethod(method)}
    >
      <Text className={`font-medium ${paymentMethod === method ? 'text-orange-600' : 'text-gray-700'}`}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-4">
        {/* Resumo do pedido */}
        <View className="bg-white rounded-lg p-4 mb-4">
          <Text className="text-lg font-semibold mb-3">Resumo do pedido</Text>
          
          {items.map((item) => (
            <View key={item.product.id} className="flex-row justify-between items-center py-2">
              <View className="flex-1">
                <Text className="font-medium">{item.product.name}</Text>
                <Text className="text-gray-600 text-sm">Qtd: {item.quantity}</Text>
              </View>
              <Text className="font-medium">R$ {item.total.toFixed(2)}</Text>
            </View>
          ))}

          <View className="border-t border-gray-200 mt-3 pt-3">
            <View className="flex-row justify-between py-1">
              <Text className="text-gray-600">Subtotal</Text>
              <Text>R$ {subtotal.toFixed(2)}</Text>
            </View>
            <View className="flex-row justify-between py-1">
              <Text className="text-gray-600">Taxa de entrega</Text>
              <Text>R$ {deliveryFee.toFixed(2)}</Text>
            </View>
            <View className="flex-row justify-between py-1">
              <Text className="text-gray-600">Taxa de serviço</Text>
              <Text>R$ {serviceFee.toFixed(2)}</Text>
            </View>
            <View className="flex-row justify-between py-2 border-t border-gray-200 mt-2">
              <Text className="font-semibold text-lg">Total</Text>
              <Text className="font-semibold text-lg">R$ {total.toFixed(2)}</Text>
            </View>
          </View>
        </View>

        {/* Método de pagamento */}
        <View className="bg-white rounded-lg p-4 mb-4">
          <Text className="text-lg font-semibold mb-3">Método de pagamento</Text>
          
          <PaymentMethodButton method="PIX" label="PIX" />
          <PaymentMethodButton method="CARD" label="Cartão de crédito/débito" />
          <PaymentMethodButton method="CASH" label="Dinheiro na entrega" />
        </View>

        {/* Botão finalizar */}
        <TouchableOpacity
          className={`p-4 rounded-lg ${loading ? 'bg-gray-400' : 'bg-orange-500'}`}
          onPress={handleCheckout}
          disabled={loading}
        >
          <Text className="text-white text-center font-semibold text-lg">
            {loading ? 'Processando...' : `Finalizar pedido - R$ ${total.toFixed(2)}`}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default Checkout;