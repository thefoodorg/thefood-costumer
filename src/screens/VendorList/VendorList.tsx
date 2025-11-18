import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from "react-native";
import { useVendors } from "@hooks/useVendors";
import { Vendor } from "@service/VendorService";

interface VendorListProps {
  navigation: any;
}

const VendorList: React.FC<VendorListProps> = ({ navigation }) => {
  const { vendors, loading, error, refetch } = useVendors();

  const renderVendor = ({ item }: { item: Vendor }) => (
    <TouchableOpacity
      className="bg-white p-4 mb-3 rounded-lg shadow-sm"
      onPress={() =>
        navigation.navigate("RestaurantDetail", { vendorId: item.id })
      }
    >
      {item.banner_url && (
        <Image
          source={{ uri: item.banner_url }}
          className="w-full h-32 rounded-lg mb-2"
          resizeMode="cover"
        />
      )}

      <View className="flex-row items-center justify-between">
        <View className="flex-1">
          <Text className="text-lg font-semibold text-gray-800">
            {item.name}
          </Text>
          {item.description && (
            <Text className="text-sm text-gray-600 mt-1" numberOfLines={2}>
              {item.description}
            </Text>
          )}

          <View className="flex-row items-center mt-2">
            <Text className="text-sm text-gray-500">
              ⭐ {item.rating.toFixed(1)}
            </Text>
            {item.delivery_time && (
              <Text className="text-sm text-gray-500 ml-3">
                🕒 {item.delivery_time}
              </Text>
            )}
            <Text className="text-sm text-gray-500 ml-3">
              🚚 R$ {item.delivery_fee.toFixed(2)}
            </Text>
          </View>
        </View>

        <View
          className={`px-2 py-1 rounded-full ${item.is_open ? "bg-green-100" : "bg-red-100"}`}
        >
          <Text
            className={`text-xs font-medium ${item.is_open ? "text-green-800" : "text-red-800"}`}
          >
            {item.is_open ? "Aberto" : "Fechado"}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color="#FF6B35" />
        <Text className="mt-2 text-gray-600">
          Carregando estabelecimentos...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 justify-center items-center px-4">
        <Text className="text-red-600 text-center mb-4">{error}</Text>
        <TouchableOpacity
          className="bg-orange-500 px-6 py-3 rounded-lg"
          onPress={refetch}
        >
          <Text className="text-white font-medium">Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      <FlatList
        data={vendors}
        renderItem={renderVendor}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
        onRefresh={refetch}
        refreshing={loading}
      />
    </View>
  );
};

export default VendorList;
