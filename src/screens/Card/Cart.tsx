import { FlatList, SafeAreaView, Text, View } from "react-native";

import { useTheme, useNavigation } from "@react-navigation/native";
import HeaderComponent from "@components/Header";
import AnimatedButton from "@components/AnimatedButton";
import { useCart } from "@hooks/useCart";
import CartCard from "../Order/components/CartCard";
import { Navigation } from "src/types/RootStackParamList";
import { AppRoutes } from "@constantes/routes";

const CartScreen = () => {
  const { items, getSubtotal } = useCart();
  const { colors } = useTheme();
  const navigation = useNavigation<Navigation>();

  const subtotal = getSubtotal();
  const serviceFee = subtotal * 0.05;
  const deliveryFee = subtotal > 50 ? 0 : 5.9;
  const total = subtotal + serviceFee + deliveryFee;

  return (
    <SafeAreaView className="flex-1 bg-[#f2f2f2]">
      <HeaderComponent title="Carrinho" />
      <View className="flex-1 ps-[16px] pe-[16px]">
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
            <AnimatedButton onPress={() => navigation.navigate(AppRoutes.CHECKOUT)}>
              <View
                style={{ backgroundColor: colors.primary }}
                className="h-[56px] rounded-[100px] w-full flex justify-center items-center"
              >
                <Text className="text-[#fff]">Finalizar pedido</Text>
              </View>
            </AnimatedButton>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default CartScreen;
