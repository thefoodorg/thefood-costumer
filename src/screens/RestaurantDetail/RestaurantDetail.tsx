import { useNavigation, useRoute, useTheme } from "@react-navigation/native";
import {
  FlatList,
  Image,
  ImageBackground,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Clock from "@assets/Clock.png";
import Delivery from "@assets/Delivery.png";
import Left from "@assets/icon/chevron-left.png";
import Star from "@assets/Star.png";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import HeartOutline from "@assets/icon/heart-outline.png";
import Plus from "@assets/icon/plus.png";

import Category from "./components/Category";
import { Navigation } from "src/types/RootStackParamList";
import AnimatedButton from "@components/AnimatedButton";
import { AppRoutes } from "@constantes/routes";
import { useEffect, useState } from "react";
import VendorService, { Vendor, VendorStatus } from "@service/VendorService";

const RestaurantDetail = () => {
  const [category, setCategory] = useState(0);
  const [data, setData] = useState<Vendor | undefined>(undefined);
  const [status, setStatus] = useState<VendorStatus | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const vendorService = new VendorService();
  const route = useRoute();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Navigation>();
  const { colors } = useTheme();
  const { id } = route.params as {
    id: string;
  };

  const ChangeCategory = (name: string) => {
    if (!data) return;

    const newCategories = data.categories.map((cat) => ({
      ...cat,
      active: cat.name === name,
    }));

    setData((prev) => ({
      ...prev!,
      categories: newCategories,
    }));

    const index = newCategories.findIndex((cat) => cat.name === name);
    setCategory(index);
  };

  const loadVendor = async () => {
    try {
      setLoading(true);
      const [vendor, vendorStatus] = await Promise.all([
        vendorService.getById(Number(id)),
        vendorService.getStatus(Number(id))
      ]);
      setData(vendor);
      setStatus(vendorStatus);
    } catch (error) {
      console.error('Erro ao carregar estabelecimento:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVendor();
  }, [id]);

  return (
    <SafeAreaView>
      <View className="pb-[10px] relative">
        <View className="ms-[16px]">
          <AnimatedButton onPress={() => navigation.goBack()}>
            <View className="w-[45px] border border-[#EDEDED] h-[45px]  rounded-[100%] flex justify-center items-center">
              <Image source={Left} className="w-[22px] h-[22px] me-[3px]" />
            </View>
          </AnimatedButton>
        </View>
        <View className="absolute h-full w-full flex justify-center items-center">
          <Text className="font-semibold text-[15px]">Detalhes</Text>
        </View>
      </View>
      <FlatList
        ListHeaderComponent={
          <View>
            <View>
              <View className="mt-4">
                <View className="rounded-[10px] overflow-hidden">
                  <ImageBackground
                    source={{ uri: data?.banner_url }}
                    className="w-full h-[200px]"
                  >
                    <View className="w-full h-[100%] bg-[#00000063]"></View>
                  </ImageBackground>
                </View>

                <View className="mt-4 flex">
                  <View>
                    <Text className="text-[25px] font-[openSans-semiBold]">
                      {data?.name}
                    </Text>
                    <Text className="text-[16px] text-[#A0A5BA]">
                      {data?.description}
                    </Text>
                  </View>
                </View>
                <View className="flex flex-row mt-3 gap-4">
                  <View className="flex flex-row justify-start items-center gap-1">
                    <Image source={Star} className="w-[20px] h-[20px]" />
                    <Text className="font-bold">{data?.rating}</Text>
                  </View>
                  <View className="flex flex-row justify-start items-center  gap-2">
                    <Image source={Clock} className="w-[20px] h-[20px]" />
                    <Text>{data?.delivery_time || '45-55 min'}</Text>
                  </View>
                  <View className="flex flex-row justify-start items-center gap-2">
                    <Image
                      style={{ resizeMode: "contain" }}
                      source={Delivery}
                      className="w-[24px] h-[18px]"
                    />
                    <Text>R$ {(data?.delivery_fee && typeof data.delivery_fee === 'number') ? data.delivery_fee.toFixed(2).replace('.', ',') : '0,00'}</Text>
                  </View>
                </View>
              </View>
            </View>
            {status && (
              <View className={`p-3 mx-4 rounded-lg mt-4 ${
                status.is_open ? 'bg-green-100' : 'bg-red-100'
              }`}>
                <Text className={`text-center font-semibold ${
                  status.is_open ? 'text-green-600' : 'text-red-600'
                }`}>
                  {status.is_open ? '🟢' : '🔴'} {status.message}
                </Text>
                {!status.is_open && status.next_opening && (
                  <Text className="text-gray-600 text-center mt-1 text-sm">
                    Próxima abertura: {status.next_opening}
                  </Text>
                )}
              </View>
            )}
            {/* <Category data={data?.categories} onPress={ChangeCategory} /> */}
          </View>
        }
        data={status?.is_open ? [] : []} // Remover produtos quando fechado
        numColumns={2}
        className="ps-[16px] pe-[16px] bg-[#f6f6f6]"
        renderItem={({ item, index }) => (
          <View className="p-2 m-[2px] w-[50%] bg-[#fff] mt-4 relative rounded-[8px]">
            <View className="absolute top-[15px] left-[15px]">
              <TouchableOpacity
                activeOpacity={0.7}
                className="bg-[#ffffff96] p-2 z-10 rounded-[100px]"
              >
                <Image
                  source={HeartOutline}
                  className="w-[25px] h-[25px]"
                  style={{ tintColor: "#fff" }}
                />
              </TouchableOpacity>
            </View>
            <View className="h-[260px]">
              <Image
                className="w-full h-[130px] rounded-[8px]"
                source={{ uri: item.images[0] }}
              />
              <View className="mt-2">
                <Text className="font-[sen-bold] text-[15px]">{item.name}</Text>
                <Text className="text-[#646982]">{item.description}</Text>
              </View>
              <View className="absolute bottom-0 flex justify-between flex-row items-end w-full p-2">
                <Text className="text-[19px] font-[sen-bold]">{`R$ ${item.price
                  .toFixed(2)
                  .replace(".", ",")}`}</Text>
                <AnimatedButton
                  onPress={() => {
                    navigation.navigate(AppRoutes.FOOD_COMPLEMENT, {
                      data: item,
                    });
                  }}
                >
                  <View
                    className="w-[40px] h-[40px] rounded-[100px] flex justify-center items-center"
                    style={{ backgroundColor: colors.primary }}
                  >
                    <Image source={Plus} className="w-[26px] h-[26px]" />
                  </View>
                </AnimatedButton>
              </View>
            </View>
          </View>
        )}
        ListEmptyComponent={
          !status?.is_open ? (
            <View className="flex-1 justify-center items-center py-10">
              <Text className="text-gray-500 text-center">
                Este estabelecimento está fechado.\n{status?.next_opening ? `Abre ${status.next_opening}` : 'Volte mais tarde para ver o cardápio!'}
              </Text>
            </View>
          ) : loading ? (
            <View className="flex-1 justify-center items-center py-10">
              <Text className="text-gray-500">Carregando cardápio...</Text>
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
};

export default RestaurantDetail;
