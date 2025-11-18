import { useNavigation, useRoute, useTheme } from "@react-navigation/native";
import {
  FlatList,
  Image,
  ImageBackground,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  Animated,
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
import { useEffect, useState, useRef } from "react";
import VendorService, { Vendor, VendorStatus } from "@service/VendorService";
import CategoryService, {
  Category as CategoryType,
} from "@service/CategoryService";
import ProductService, { Product } from "@service/ProductService";

const VendorDetail = () => {
  const [category, setCategory] = useState(0);
  const [data, setData] = useState<Vendor | undefined>(undefined);
  const [status, setStatus] = useState<VendorStatus | undefined>(undefined);
  const [categories, setCategories] = useState<
    { id: string; name: string; active: boolean }[]
  >([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const vendorService = new VendorService();
  const categoryService = new CategoryService();
  const productService = new ProductService();
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const route = useRoute();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Navigation>();
  const { colors } = useTheme();
  const { id } = route.params as {
    id: string;
  };

  const ChangeCategory = (name: string) => {
    const newCategories = categories.map((cat) => ({
      ...cat,
      active: cat.name === name,
    }));

    setCategories(newCategories);
    const index = newCategories.findIndex((cat) => cat.name === name);
    setCategory(index);
  };

  const loadVendor = async () => {
    try {
      setLoading(true);
      const [vendor, vendorStatus, vendorCategories, vendorProducts] =
        await Promise.all([
          vendorService.getById(Number(id)),
          vendorService.getStatus(Number(id)),
          categoryService.getByVendor(Number(id)),
          productService.getByVendor(Number(id)),
        ]);

      // Marcar primeira categoria como ativa
      const categoriesWithActive = vendorCategories.map(
        (cat: CategoryType, index: number) => ({
          id: cat.id.toString(),
          name: cat.name,
          active: index === 0,
        })
      );

      setData(vendor);
      setStatus(vendorStatus);
      setCategories(categoriesWithActive);
      setProducts(vendorProducts);
    } catch (error) {
      console.error("Erro ao carregar estabelecimento:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVendor();
  }, [id]);

  useEffect(() => {
    if (status?.is_open) {
      const pulse = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      );
      pulse.start();
      return () => pulse.stop();
    }
  }, [status?.is_open, pulseAnim]);

  return (
    <SafeAreaView>
      <View className="pb-[10px] relative">
        <View className="ms-[16px]">
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <View className="w-[45px] border border-[#EDEDED] h-[45px]  rounded-[100%] flex justify-center items-center">
              <Image source={Left} className="w-[22px] h-[22px] me-[3px]" />
            </View>
          </TouchableOpacity>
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
                <View className="flex flex-row mt-3 gap-4 items-center">
                  <View className="flex flex-row justify-start items-center gap-1">
                    <Image source={Star} className="w-[20px] h-[20px]" />
                    <Text className="font-bold">{data?.rating}</Text>
                  </View>
                  <View className="flex flex-row justify-start items-center  gap-2">
                    <Image source={Clock} className="w-[20px] h-[20px]" />
                    <Text>{data?.delivery_time || "45-55 min"}</Text>
                  </View>
                  <View className="flex flex-row justify-start items-center gap-2">
                    <Image
                      style={{ resizeMode: "contain" }}
                      source={Delivery}
                      className="w-[24px] h-[18px]"
                    />
                    <Text>
                      R${" "}
                      {data?.delivery_fee &&
                      typeof data.delivery_fee === "number"
                        ? data.delivery_fee.toFixed(2).replace(".", ",")
                        : "0,00"}
                    </Text>
                  </View>
                  {status && (
                    <View className="flex-row items-center gap-1">
                      <Animated.View
                        style={{
                          transform: [
                            { scale: status.is_open ? pulseAnim : 1 },
                          ],
                          width: 8,
                          height: 8,
                          borderRadius: 4,
                          backgroundColor: status.is_open
                            ? "#10B981"
                            : "#EF4444",
                        }}
                      />
                      <Text
                        className={`text-xs font-medium ${
                          status.is_open ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {status.is_open ? "Aberto" : "Fechado"}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            </View>

            <Category data={categories} onPress={ChangeCategory} />
          </View>
        }
        data={
          status?.is_open
            ? products.filter((product) => {
                if (!product.is_available) return false;

                const selectedCategory = categories[category];
                if (!selectedCategory) return true;

                // Filtrar por categoria baseado no nome do produto
                switch (selectedCategory.name) {
                  case "Pizzas Tradicionais":
                    return (
                      product.name.toLowerCase().includes("pizza") &&
                      (product.name.toLowerCase().includes("margherita") ||
                        product.name.toLowerCase().includes("calabresa") ||
                        product.name.toLowerCase().includes("portuguesa"))
                    );
                  case "Pizzas Especiais":
                    return (
                      product.name.toLowerCase().includes("pizza") &&
                      (product.name.toLowerCase().includes("quatro queijos") ||
                        product.name.toLowerCase().includes("frango"))
                    );
                  case "Bebidas":
                    return (
                      product.name.toLowerCase().includes("coca") ||
                      product.name.toLowerCase().includes("suco")
                    );
                  case "Sobremesas":
                    return product.name.toLowerCase().includes("pudim");
                  default:
                    return true;
                }
              })
            : []
        }
        numColumns={2}
        className="ps-[16px] pe-[16px] bg-[#f6f6f6]"
        contentContainerStyle={{ paddingBottom: 100 }}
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
                source={{
                  uri:
                    item.images?.[0] ||
                    "https://via.placeholder.com/300x200?text=Sem+Imagem",
                }}
              />
              <View className="mt-2">
                <Text className="font-[sen-bold] text-[15px]">{item.name}</Text>
                <Text className="text-[#646982]">{item.description}</Text>
              </View>
              <View className="absolute bottom-0 flex justify-between flex-row items-end w-full p-2">
                <Text className="text-[19px] font-[sen-bold]">{`R$ ${item.price ? parseFloat(item.price.toString()).toFixed(2).replace(".", ",") : "0,00"}`}</Text>
                <AnimatedButton
                  onPress={() => {
                    navigation.navigate(AppRoutes.FOOD_COMPLEMENT, {
                      data: {
                        ...item,
                        description: item.description || "",
                        price:
                          typeof item.price === "string"
                            ? parseFloat(item.price)
                            : item.price,
                        cooking_time: item.cooking_time || 0,
                        public_cooking_time: item.public_cooking_time || 0,
                      },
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
                Este estabelecimento está fechado.\n
                {status?.next_opening
                  ? `Abre ${status.next_opening}`
                  : "Volte mais tarde para ver o cardápio!"}
              </Text>
            </View>
          ) : loading ? (
            <View className="flex-1 justify-center items-center py-10">
              <Text className="text-gray-500">Carregando cardápio...</Text>
            </View>
          ) : (
            <View className="flex-1 justify-center items-center py-10">
              <Text className="text-gray-500 text-center">
                Nenhum produto encontrado
              </Text>
            </View>
          )
        }
      />
    </SafeAreaView>
  );
};

export default VendorDetail;
