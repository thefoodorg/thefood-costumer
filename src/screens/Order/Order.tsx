import { FlatList, SafeAreaView, Text, View, TouchableOpacity } from "react-native";
import { useState } from "react";

import CartCard from "./components/CartCard";

import { useTheme, useNavigation } from "@react-navigation/native";
import { useCart } from "@hooks/useCart";
import HeaderComponent from "@components/Header";
import AnimatedButton from "@components/AnimatedButton";

const OrderScreen = () => {
  const { items, getSubtotal, getTotalItems } = useCart();
  const { colors } = useTheme();
  const navigation = useNavigation();
  const [selectedPayment, setSelectedPayment] = useState("CREDIT_CARD");
  
  console.log('🔍 [ORDER] selectedPayment atual:', selectedPayment);

  const handleFinishOrder = async () => {
    console.log('🔄 [ORDER] handleFinishOrder chamado');
    console.log('🔄 [ORDER] selectedPayment:', selectedPayment);
    console.log('🔄 [ORDER] items.length:', items.length);
    
    if (selectedPayment === "PIX") {
      // PIX vai direto para tela de pedidos
      try {
        // TODO: Criar pedido com PIX via API
        (navigation as any).navigate("ListOrder");
      } catch (error) {
        console.error("Erro ao criar pedido PIX:", error);
      }
    } else {
      // Primeiro criar o pedido, depois processar pagamento
      try {
        console.log('🔄 [ORDER] Preparando dados do cartão');
        const orderId = 38; // Use um orderId que existe no banco
        
        const paymentData = {
          orderId: orderId,
          method: "CREDIT_CARD",
          amount: total,
          creditCard: {
            holderName: "TESTE APROVADO",
            number: "4000000000000010",
            expiryMonth: "12",
            expiryYear: "30",
            ccv: "123"
          },
          creditCardHolderInfo: {
            name: "TESTE APROVADO",
            email: "teste@email.com",
            cpfCnpj: "12345678901",
            postalCode: "01310-100",
            addressNumber: "123",
            phone: "11999999999"
          }
        };
        
        console.log('🔄 [ORDER] PaymentData criado:', JSON.stringify(paymentData, null, 2));
        (navigation as any).navigate("PaymentProcessing", { paymentData });
      } catch (error) {
        console.error("Erro ao criar pedido:", error);
      }
    }
  };

  const subtotal = getSubtotal();
  const serviceFee = subtotal * 0.05; // 5% taxa de serviço
  const deliveryFee = subtotal > 50 ? 0 : 5.9; // Grátis acima de R$ 50
  const total = subtotal + serviceFee + deliveryFee;

  return (
    <SafeAreaView className="flex-1 bg-[#f2f2f2]">
      <View className="flex-1 ps-[16px] pe-[16px] pt-[12px]">
        <HeaderComponent title="Detalhe Pedido" />
        {items.length === 0 ? (
          <View className="flex-1 justify-center items-center">
            <Text className="text-[18px] text-gray-500">
              Seu carrinho está vazio
            </Text>
          </View>
        ) : (
          <FlatList
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ marginTop: 10 }}
            data={items}
            renderItem={({ index, item }) => (
              <CartCard item={item} key={index} />
            )}
          />
        )}

        {items.length > 0 && (
          <View className="mb-3 mt-4 p-4 rounded-[20px] bg-[#fff]">
            <View className=" pt-[5px] pb-[5px] flex flex-row justify-between">
              <Text>Subtotal</Text>
              <Text>R$ {subtotal.toFixed(2).replace(".", ",")}</Text>
            </View>

            <View className=" pt-[5px] pb-[5px] flex flex-row justify-between">
              <Text>Taxa de serviço</Text>
              <Text>R$ {serviceFee.toFixed(2).replace(".", ",")}</Text>
            </View>
            <View className=" pt-[5px] pb-[5px] flex flex-row justify-between">
              <Text>Delivery</Text>
              <Text>
                {deliveryFee === 0
                  ? "Grátis"
                  : `R$ ${deliveryFee.toFixed(2).replace(".", ",")}`}
              </Text>
            </View>
            <View className=" pt-[10px] mt-[10px]  pb-[5px] flex flex-row justify-between border-t border-[#ddd]">
              <Text className="text-[20px] font-bold">Total</Text>
              <Text className="text-[20px] font-bold">
                R$ {total.toFixed(2).replace(".", ",")}
              </Text>
            </View>
          </View>
        )}

        {items.length > 0 && (
          <View className="mt-3 mb-4">
            <TouchableOpacity onPress={handleFinishOrder}>
              <View
                style={{ backgroundColor: colors.primary }}
                className="h-[56px] rounded-[100px] w-full flex justify-center items-center"
              >
                <Text className="text-[#fff]">
                  {selectedPayment === "PIX" ? "Pagar com PIX" : "Finalizar pedido"}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default OrderScreen;
