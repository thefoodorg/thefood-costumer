import AnimatedButton from "@components/AnimatedButton";
import HeaderComponent from "@components/Header";
import { AppRoutes } from "@constantes/routes";
import { useOrders } from "@contexts/OrderContext";
import { usePayment } from "@contexts/PaymentContext";
import { useAddresses } from "@hooks/useAddresses";
import { useCart } from "@hooks/useCart";
import { useNotifications } from "@hooks/useNotifications";
import { useNavigation, useTheme } from "@react-navigation/native";
import { OrderService } from "@service/OrderService";
import VendorService from "@service/VendorService";
import { getCardBrand } from "@util/cardUtils";
import {
  Banknote,
  ChevronRight,
  CreditCard,
  MapPin,
  ShoppingCart,
  Smartphone,
} from "lucide-react-native";
import { useState } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Navigation } from "src/types/RootStackParamList";

const CheckoutScreen = () => {
  const { items, getSubtotal, clearCart, getVendorId } = useCart();
  const { addresses } = useAddresses();
  const { paymentMethods } = usePayment();

  const { colors } = useTheme();
  const navigation = useNavigation<Navigation>();
  const [isProcessing, setIsProcessing] = useState(false);
  const [vendorName, setVendorName] = useState<string>("Restaurante");

  // Primeiro endereço como selecionado (ou null se não houver)
  const selectedAddress = addresses.length > 0 ? addresses[0] : null;

  // Método de pagamento selecionado
  const selectedPayment = paymentMethods.find((method) => method.selected);

  const subtotal = getSubtotal();
  const serviceFee = subtotal * 0.05;
  const deliveryFee = subtotal > 50 ? 0 : 5.9;
  const total = subtotal + serviceFee + deliveryFee;

  // Debug
  console.log("Cart items:", items);
  console.log("Subtotal:", subtotal);
  console.log("Items length:", items.length);

  const handleConfirmOrder = async () => {
    if (isProcessing) return; // Evita múltiplas chamadas

    if (items.length === 0) {
      alert("Adicione itens ao carrinho primeiro");
      return;
    }

    if (!selectedPayment) {
      alert("Selecione um método de pagamento");
      return;
    }

    if (!selectedAddress) {
      alert("Selecione um endereço de entrega");
      return;
    }

    setIsProcessing(true);
    try {
      // 1. Buscar nome do vendor
      const vendorService = new VendorService();
      const vendorId = getVendorId();
      if (vendorId) {
        try {
          const vendor = await vendorService.getById(vendorId);
          setVendorName(vendor.name);
        } catch (error) {
          console.log("Erro ao buscar vendor, usando nome padrão");
        }
      }

      // 2. Criar pedido na API usando OrderService
      const orderData = {
        date: new Date(),
        restaurant: vendorName,
        image:
          items[0]?.product?.images?.[0] || "https://via.placeholder.com/60",
        status: "pending" as const,
        estimatedTime: "30-45 min",
        items: items.map((item) => ({
          id: item.product.id.toString(),
          name: item.product.name,
          quantity: item.quantity,
          price:
            typeof item.product.price === "string"
              ? parseFloat(item.product.price)
              : item.product.price,
        })),
        total,
        paymentMethod: selectedPayment.title,
        vendor_id: getVendorId() || 1,
      };

      const order = await OrderService.createOrder(orderData);

      // 2. Limpar carrinho (não adicionar ao contexto, já está na API)
      clearCart();

      // 3. Criar dados do pagamento para todos os métodos
      const paymentData = {
        orderId: parseInt(order.id),
        method:
          selectedPayment.type === "pix"
            ? "PIX"
            : selectedPayment.type === "cash"
              ? "CASH"
              : "CREDIT_CARD",
        amount: total,
        creditCard:
          selectedPayment.type === "credit"
            ? {
                holderName: "TESTE APROVADO",
                number: "4000000000000010",
                expiryMonth: "12",
                expiryYear: "30",
                ccv: "123",
              }
            : undefined,
        creditCardHolderInfo:
          selectedPayment.type === "credit"
            ? {
                name: "Cliente Teste",
                email: "cliente@test.com",
                cpfCnpj: "11144477735",
                postalCode: selectedAddress.zip || "01310-100",
                addressNumber: selectedAddress.number || "123",
                phone: "11999999999",
              }
            : undefined,
      };

      // 4. Ir para tela de processamento para todos os métodos
      (navigation as any).navigate(AppRoutes.PAYMENT_PROCESSING, {
        paymentData,
      });
    } catch (error) {
      console.error("Erro detalhado ao processar pedido:", error);
      alert(`Erro ao processar pedido: ${error.message || "Tente novamente"}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#fff]">
      <View className="px-4 py-2">
        <HeaderComponent title="Checkout" noBack={false} />
      </View>

      <ScrollView className="flex-1 px-4 pt-3">
        {/* Resumo do Pedido */}
        <View
          className="bg-white rounded-[15px] p-5 mb-2"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center">
              <ShoppingCart size={24} color={colors.primary} />
              <Text className="text-[18px] font-bold ml-3">
                Resumo do Pedido
              </Text>
            </View>
          </View>
          {items.length === 0 ? (
            <Text className="text-center text-gray-500 py-4">
              Nenhum item no carrinho
            </Text>
          ) : (
            items.map((item, index) => (
              <View
                key={index}
                className="flex-row justify-between items-center py-3 border-b border-gray-100 last:border-b-0"
              >
                <View className="flex-1">
                  <Text className="text-[16px] font-medium">
                    {item.quantity}x {item.product.name}
                  </Text>
                  <Text className="text-[14px] text-gray-500 mt-1">
                    {item.product.description}
                  </Text>
                  <Text
                    className="text-[16px] font-bold mt-2"
                    style={{ color: colors.primary }}
                  >
                    R$ {item.total.toFixed(2).replace(".", ",")}
                  </Text>
                </View>
              </View>
            ))
          )}
        </View>

        {/* Endereço de Entrega */}
        <TouchableOpacity
          className="bg-white rounded-[15px] p-5 mb-2 relative"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 3,
          }}
          activeOpacity={0.7}
          onPress={() => navigation.navigate(AppRoutes.ADDRESS_SELECT)}
        >
          <View className="flex-row items-center mb-3">
            <MapPin size={24} color={colors.primary} />
            <Text className="text-[18px] font-bold ml-3">
              Endereço de Entrega
            </Text>
          </View>
          <View className="absolute h-[101px] right-[12px] flex justify-center items-center">
            <ChevronRight size={24} color="#9CA3AF" />
          </View>
          <View className="ml-9">
            {selectedAddress ? (
              <>
                <Text className="text-[16px] font-medium text-gray-800">
                  {selectedAddress.getFullAddress()}
                </Text>
                <Text className="text-[14px] text-gray-500 mt-1">
                  {selectedAddress.getLocationString()}
                </Text>
              </>
            ) : (
              <Text className="text-[16px] text-gray-500">
                Selecione um endereço
              </Text>
            )}
          </View>
        </TouchableOpacity>

        {/* Método de Pagamento */}
        <TouchableOpacity
          className="bg-white rounded-[15px] p-5 mb-3 relative"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 3,
          }}
          activeOpacity={0.7}
          onPress={() => navigation.navigate(AppRoutes.PAYMENT_SELECT)}
        >
          <View className="flex-row items-center mb-3">
            {selectedPayment?.type === "pix" ? (
              <Smartphone size={24} color={colors.primary} />
            ) : selectedPayment?.type === "cash" ? (
              <Banknote size={24} color={colors.primary} />
            ) : selectedPayment?.cardNumber ? (
              <Image
                source={getCardBrand(selectedPayment.cardNumber)?.icon}
                style={{ width: 40, height: 28 }}
                resizeMode="contain"
              />
            ) : (
              <CreditCard size={24} color={colors.primary} />
            )}
            <Text className="text-[18px] font-bold ml-1">
              Método de Pagamento
            </Text>
          </View>
          <View className="absolute h-[101px] right-[14px] flex justify-center items-center">
            <ChevronRight size={24} color="#9CA3AF" />
          </View>
          <View className="ml-9">
            <Text className="text-[16px] font-medium text-gray-800">
              {selectedPayment?.title || "Selecione um método"}
            </Text>
            <Text className="text-[14px] text-gray-500 mt-1">
              {selectedPayment?.details || "Nenhum método selecionado"}
            </Text>
          </View>
        </TouchableOpacity>

        {/* Resumo de Valores */}
        <View
          className="bg-white rounded-[15px] p-5 mb-4"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <Text className="text-[18px] font-bold mb-3">Resumo de Valores</Text>

          <View className="flex-row justify-between py-1">
            <Text className="text-[16px]">Subtotal</Text>
            <Text className="text-[16px]">
              R$ {subtotal.toFixed(2).replace(".", ",")}
            </Text>
          </View>

          <View className="flex-row justify-between py-1">
            <Text className="text-[16px]">Taxa de serviço</Text>
            <Text className="text-[16px]">
              R$ {serviceFee.toFixed(2).replace(".", ",")}
            </Text>
          </View>

          <View className="flex-row justify-between py-1">
            <Text className="text-[16px]">Entrega</Text>
            <Text className="text-[16px]">
              {deliveryFee === 0
                ? "Grátis"
                : `R$ ${deliveryFee.toFixed(2).replace(".", ",")}`}
            </Text>
          </View>

          <View className="border-t border-gray-200 mt-2 pt-2">
            <View className="flex-row justify-between">
              <Text className="text-[20px] font-bold">Total</Text>
              <Text className="text-[20px] font-bold">
                R$ {total.toFixed(2).replace(".", ",")}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Botão Confirmar Pedido */}
      <View className="px-4 pb-4">
        <AnimatedButton onPress={handleConfirmOrder}>
          <View
            style={{ backgroundColor: colors.primary }}
            className="h-[56px] rounded-[100px] w-full flex justify-center items-center"
          >
            <Text className="text-white text-[18px] font-semibold">
              Confirmar Pedido - R$ {total.toFixed(2).replace(".", ",")}
            </Text>
          </View>
        </AnimatedButton>
      </View>
    </SafeAreaView>
  );
};

export default CheckoutScreen;
