import { useTheme } from "@react-navigation/native";
import { FlatList, ActivityIndicator, View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState, useEffect } from "react";
import Categories from "./components/Categories";
import Header from "./components/Header";
import LegendRestaurant from "./components/LegendRestaurant";
import VendorCard from "./components/VendorCard";
import Search from "./components/Search";
import UserName from "./components/UserName";
import VendorService, { Vendor } from "@service/VendorService";

const HomeScreen = () => {
  const { colors, dark } = useTheme();
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const vendorService = new VendorService();

  useEffect(() => {
    loadVendors();
  }, []);

  const loadVendors = async () => {
    try {
      setLoading(true);
      const data = await vendorService.getAll();
      setVendors(data);
    } catch (err) {
      setError('Erro ao carregar estabelecimentos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView
      className="h-screen ps-[16px] pe-[16px] pt-[1px]"
      style={{ backgroundColor: colors.background }}
    >
      <Header />
      <FlatList
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListHeaderComponent={
          <>
            <UserName />
            <Search />
            <Categories />
            <LegendRestaurant />
          </>
        }
        data={vendors}
        renderItem={({ item }) => <VendorCard item={item} />}
        ListEmptyComponent={
          loading ? (
            <View className="flex-1 justify-center items-center py-10">
              <ActivityIndicator size="large" color={colors.primary} />
              <Text className="mt-2 text-gray-500">Carregando estabelecimentos...</Text>
            </View>
          ) : error ? (
            <View className="flex-1 justify-center items-center py-10">
              <Text className="text-red-500">{error}</Text>
            </View>
          ) : (
            <View className="flex-1 justify-center items-center py-10">
              <Text className="text-gray-500">Nenhum estabelecimento encontrado</Text>
            </View>
          )
        }
      />
    </SafeAreaView>
  );
};

export default HomeScreen;
