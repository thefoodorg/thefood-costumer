import React, { useRef } from "react";
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from "react-native";
import { useRoute, useNavigation, useTheme } from "@react-navigation/native";
import {
  ArrowLeft,
  Phone,
  MessageSquare,
  MapPin,
  Bike,
} from "lucide-react-native";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const DeliveryTracking = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { orderId } = route.params as { orderId: string };
  const bottomSheetRef = useRef<BottomSheet>(null);
  const { colors } = useTheme();

  return (
    <GestureHandlerRootView className="flex-1">
      <View className="flex-1 bg-white">
        {/* Header transparente sobre o mapa */}
        <View className="absolute top-12 left-0 right-0 z-10 flex-row items-center justify-between px-4">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="bg-white/90 p-3 rounded-full"
          >
            <ArrowLeft size={20} color="#000" />
          </TouchableOpacity>
          <View className="bg-white/90 px-4 py-2 rounded-full">
            <Text className="font-semibold">Pedido #{orderId}</Text>
          </View>
          <View className="w-11" />
        </View>

        {/* Mapa em tela cheia */}
        <View className="flex-1 bg-green-100 relative">
          {/* Simulação de mapa expandido */}
          <View className="flex-1 justify-center items-center">
            {/* Ruas simuladas */}
            <View className="absolute inset-8">
              <View className="w-full h-1 bg-gray-400 absolute top-16" />
              <View className="w-full h-1 bg-gray-400 absolute top-32" />
              <View className="w-full h-1 bg-gray-400 absolute bottom-16" />
              <View className="h-full w-1 bg-gray-400 absolute left-16" />
              <View className="h-full w-1 bg-gray-400 absolute right-16" />
            </View>

            {/* Seu endereço */}
            <View className="absolute bottom-20 right-20 bg-blue-500 p-3 rounded-full">
              <MapPin size={24} color="white" />
            </View>

            {/* Entregador em movimento */}
            <View
              style={{ backgroundColor: colors.primary }}
              className="absolute top-[60%] left-[50%] bg-amber-500 p-4 rounded-full -translate-x-6 -translate-y-6"
            >
              <Bike size={28} color="white" />
            </View>

            {/* Rota tracejada */}
            <View className="absolute top-32 left-32 right-32 bottom-32 border-4 border-dashed border-amber-500 rounded-2xl" />
          </View>
        </View>

        {/* Bottom Sheet */}
        <BottomSheet
          ref={bottomSheetRef}
          index={0}
          snapPoints={["20%", "40%", "60%"]}
          backgroundStyle={{ backgroundColor: "white" }}
          handleIndicatorStyle={{ backgroundColor: "#D1D5DB" }}
        >
          <BottomSheetView className="p-6">
            {/* Imagem e info do restaurante */}
            <View className="flex-row items-center mb-4">
              <Image
                source={{ uri: "https://picsum.photos/60/60" }}
                className="w-[40px] h-[40px] rounded-xl"
              />
              <View className="ml-4 flex-1">
                <Text className="text-lg font-bold">Pizzaria Bella Vista</Text>
                <Text className="text-sm text-gray-500">
                  Hoje, 14:30 • Pedido #{orderId}
                </Text>
              </View>
            </View>

            {/* Itens do pedido */}
            <View className="mb-6">
              <Text className="text-sm text-gray-600 mb-2">
                2x Pizza Margherita
              </Text>
              <Text className="text-sm text-gray-600">1x Coca-Cola 350ml</Text>
            </View>

            {/* Tempo estimado em destaque */}
            <View className="items-center mb-6">
              <Text
                style={{ color: "#000" }}
                className="text-4xl font-extrabold text-amber-500"
              >
                15 min
              </Text>
              <Text className="text-sm text-gray-500">
                Estimativa de entrega
              </Text>
            </View>

            {/* Código de confirmação de entrega */}
            <View className="bg-gray-100 p-4 rounded-lg mb-6">
              <Text className="text-sm text-gray-600 mb-2">
                Código de confirmação
              </Text>
              <View className="flex-row justify-center">
                <Text className="text-2xl font-bold tracking-widest">
                  {orderId.slice(-4).padStart(4, "0")}
                </Text>
              </View>
              <Text className="text-xs text-gray-500 text-center mt-2">
                Mostre este código ao entregador para confirmar o recebimento
              </Text>
            </View>
            {/* Info do entregador e botões */}
            <View className="flex-row items-center justify-between mb-6 border">
              <View className="flex-row items-center flex-1">
                <Image
                  source={{ uri: "https://picsum.photos/50/50" }}
                  className="w-12 h-12 rounded-full"
                />
                <View className="ml-3">
                  <Text className="font-semibold">João Silva</Text>
                  <Text className="text-sm text-gray-500">Entregador</Text>
                </View>
              </View>

              <View className="flex-row gap-3 ">
                <TouchableOpacity className="bg-gray-100 p-3 rounded-full">
                  <Phone size={20} color="#374151" />
                </TouchableOpacity>
                <TouchableOpacity
                  style={{ backgroundColor: colors.primary }}
                  className="bg-amber-500 p-3 rounded-full"
                >
                  <MessageSquare size={20} color="white" />
                </TouchableOpacity>
              </View>
            </View>
          </BottomSheetView>
        </BottomSheet>
      </View>
    </GestureHandlerRootView>
  );
};

export default DeliveryTracking;
