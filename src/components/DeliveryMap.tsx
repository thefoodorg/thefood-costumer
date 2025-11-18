import React from "react";
import { View, Text } from "react-native";
import { MapPin, Bike, Expand } from "lucide-react-native";
import { TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

interface DeliveryMapProps {
  orderId: string;
  className?: string;
}

const DeliveryMap: React.FC<DeliveryMapProps> = ({ orderId, className }) => {
  const navigation = useNavigation();

  const handleExpandMap = () => {
    (navigation as any).navigate('DeliveryTracking', { orderId });
  };
  // Coordenadas simuladas
  const restaurantLocation = { latitude: -23.5505, longitude: -46.6333 };
  const customerLocation = { latitude: -23.5489, longitude: -46.6388 };
  const deliveryLocation = { latitude: -23.5497, longitude: -46.636 };

  const routeCoordinates = [
    restaurantLocation,
    deliveryLocation,
    customerLocation,
  ];

  return (
    <View
      className={`h-48 bg-green-100 rounded-xl overflow-hidden relative ${className || ""}`}
    >
      {/* Simulação visual de mapa */}
      <View className="flex-1 justify-center items-center">
        {/* Ruas simuladas */}
        <View className="absolute inset-4">
          <View className="w-full h-0.5 bg-gray-400 absolute top-8" />
          <View className="w-full h-0.5 bg-gray-400 absolute top-16" />
          <View className="w-full h-0.5 bg-gray-400 absolute bottom-8" />
          <View className="h-full w-0.5 bg-gray-400 absolute left-8" />
          <View className="h-full w-0.5 bg-gray-400 absolute right-8" />
        </View>

        {/* Seu endereço */}
        <View className="absolute bottom-8 right-8 bg-blue-500 p-2 rounded-full">
          <MapPin size={16} color="white" />
        </View>

        {/* Entregador em movimento */}
        <View className="absolute top-[60%] left-[50%] bg-amber-500 p-2 rounded-full -translate-x-5 -translate-y-5">
          <Bike size={17} color="white" />
        </View>

        {/* Ícone de expandir */}
        <TouchableOpacity onPress={handleExpandMap} className="absolute top-4 right-4 bg-black/50 p-2 rounded-full">
          <Expand size={16} color="white" />
        </TouchableOpacity>

        {/* Rota tracejada */}
        {/* <View className="absolute top-20 left-20 right-20 bottom-20 border-2 border-dashed border-amber-500 rounded-lg" /> */}
      </View>

      {/* Info do entregador */}
      <View className="absolute bottom-0 left-0 right-0 bg-white/95 p-3 flex-row items-center justify-between">
        <View className="flex-row items-center">
          <View className="w-8 h-8 rounded-full bg-amber-500 justify-center items-center">
            <Text className="text-white font-bold">J</Text>
          </View>
          <View className="ml-2">
            <Text className="text-sm font-semibold">João - Entregador</Text>
            <Text className="text-xs text-gray-500">Chegando em ~15 min</Text>
          </View>
        </View>
        <Text className="text-xs text-green-500 font-semibold">A caminho</Text>
      </View>
    </View>
  );
};

export default DeliveryMap;
