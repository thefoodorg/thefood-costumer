import AntDesign from "@expo/vector-icons/AntDesign";
import { useNavigation, useRoute, useTheme } from "@react-navigation/native";
import AnimatedButton from "@components/AnimatedButton";
import ImageCarousel from "@components/ImageCarousel";
import { AppRoutes, TabRoutes } from "@constantes/routes";
import { Product } from "@models/product.model";
import { useCart } from "@hooks/useCart";
import React, { useState, useMemo, useRef } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { Navigation } from "src/types/RootStackParamList";
import Clock from "@assets/Clock.png";
import ShoppingCar from "@assets/icon/shopping-car-2.png";
import Star from "@assets/Star.png";
import Chevron from "@assets/icon/chevron-left.png";
import Shared from "@assets/icon/share.png";

const FoodDetailScreen = () => {
  const route = useRoute();
  const navigation = useNavigation<Navigation>();
  const { colors, dark } = useTheme();
  const product = route.params as { data: Product };
  const { addItem, getTotalItems } = useCart();
  const scrollViewRef = useRef<ScrollView>(null);
  const bottomSheetRef = useRef<BottomSheet>(null);

  const [quantity, setQuantity] = useState(1);
  const [observation, setObservation] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [addedProductName, setAddedProductName] = useState("");

  const productPrice = useMemo(() => {
    return product.data?.price ? parseFloat(product.data.price.toString()) : 0;
  }, [product.data?.price]);

  const totalPrice = useMemo(() => {
    return productPrice * quantity;
  }, [productPrice, quantity]);

  const observationCount = observation.length;
  const maxObservationLength = 150;

  const handleIncreaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleDecreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = async () => {
    if (isAdding) return;

    setIsAdding(true);
    try {
      const productForCart = new Product(
        product.data.id,
        product.data.name,
        product.data.description,
        productPrice,
        product.data.rating || 0,
        product.data.cooking_time || 0,
        product.data.has_complement || false,
        product.data.is_available || true,
        product.data.public_cooking_time || product.data.cooking_time || 0,
        product.data.vendors_id
      );
      
      // Adicionar observação como propriedade extra se existir
      if (observation.trim()) {
        (productForCart as any).observation = observation.trim();
      }

      addItem(productForCart, quantity);
      setAddedProductName(`${quantity}x ${product.data.name}`);
      bottomSheetRef.current?.snapToIndex(0);
    } catch (error) {
      console.error("Erro ao adicionar ao carrinho:", error);
    } finally {
      setIsAdding(false);
    }
  };

  const handleObservationChange = (text: string) => {
    if (text.length <= maxObservationLength) {
      setObservation(text);
    }
  };

  const handleObservationFocus = () => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const renderBackdrop = (props: any) => (
    <BottomSheetBackdrop
      {...props}
      disappearsOnIndex={-1}
      appearsOnIndex={0}
      pressBehavior="close"
    />
  );

  const handleContinueShopping = () => {
    bottomSheetRef.current?.close();
  };

  const handleViewCart = () => {
    bottomSheetRef.current?.close();
    navigation.navigate(AppRoutes.BOTTOM_TABS, { screen: TabRoutes.ORDER });
  };

  return (
    <SafeAreaView className="flex-1">
      <View className="w-full flex justify-between items-center flex-row ps-[16px] pe-[16px]">
        <AnimatedButton onPress={() => navigation.goBack()}>
          <View className="w-[45px] border border-[#EDEDED] h-[45px] bg-[#f6f6f6] rounded-[100%] flex justify-center items-center">
            <Image source={Chevron} className="w-[22px] h-[22px] me-[3px]" />
          </View>
        </AnimatedButton>

        <Text className="font-semibold text-[15px]">Detalhe desse pedido</Text>
        <AnimatedButton>
          <View className="w-[45px] border border-[#EDEDED] h-[45px] bg-[#f6f6f6] rounded-[100%] flex justify-center items-center">
            <Image source={Shared} className="w-[22px] h-[22px] me-[3px]" />
          </View>
        </AnimatedButton>
      </View>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 10 : 10}
      >
        <ScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          className="ps-[20px] pe-[20px] pt-[1px]"
          contentContainerStyle={{ paddingBottom: 0 }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="mt-4">
            <View className="w-full h-[295px] rounded-[8px] overflow-hidden">
              <ImageCarousel
                images={["https://via.placeholder.com/300x200?text=Sem+Imagem"]}
              />
            </View>
            <View>
              <View className="flex flex-row mt-4 gap-4">
                <View className="flex flex-row justify-start items-center gap-1">
                  <Image source={Star} className="w-[20px] h-[20px]" />
                  <Text className="font-bold">{product.data.rating}</Text>
                </View>
                <View className="flex flex-row justify-start items-center  gap-2">
                  <Image source={Clock} className="w-[20px] h-[20px]" />
                  <Text>{`${product.data.cooking_time || 0} min`}</Text>
                </View>
              </View>
              <View className="mt-2">
                <Text className="text-[20px] font-[openSans-semiBold]">
                  {product.data?.name}
                </Text>
                <Text className="text-[16px] text-[#A0A5BA]">
                  {product.data?.description}
                </Text>
              </View>
              <View className="flex flex-row justify-between items-center mt-2">
                <Text className="text-[25px] font-[sen-semiBold]">
                  {`R$ ${productPrice.toFixed(2).replace(".", ",")}`}
                </Text>
                {quantity > 1 && (
                  <Text className="text-[16px] text-[#A0A5BA]">
                    Total: R$ {totalPrice.toFixed(2).replace(".", ",")}
                  </Text>
                )}
              </View>
              <View className="mt-4">
                <View>
                  <View className="flex flex-row justify-between items-center">
                    <Text className="text-[grey] font-semibold">
                      Alguma observação?
                    </Text>
                    <Text
                      className={`${
                        observationCount > maxObservationLength * 0.9
                          ? "text-red-500"
                          : "text-[grey]"
                      }`}
                    >
                      {observationCount}/{maxObservationLength}
                    </Text>
                  </View>
                  <TextInput
                    placeholder="Ex: Sem cebola, ponto da carne ao ponto..."
                    value={observation}
                    onChangeText={handleObservationChange}
                    onFocus={handleObservationFocus}
                    multiline
                    numberOfLines={3}
                    textAlignVertical="top"
                    className={`w-full h-[80px] border rounded-[8px] p-2 mt-[7px] ${
                      observationCount > maxObservationLength * 0.9
                        ? "border-red-300"
                        : "border-[#dadada]"
                    }`}
                  />
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <View
        style={{ position: "absolute", bottom: 0 }}
        className="h-[100px] pb-[10px] w-full bg-[#fff] flex-row flex justify-between items-center pe-[16px] ps-[16px]"
      >
        <View className="flex-row flex justify-center items-center gap-2">
          <AnimatedButton onPress={handleDecreaseQuantity}>
            <View
              className={`w-[40px] h-[40px] rounded-[100px] flex justify-center items-center ${
                quantity <= 1 ? "opacity-50" : "opacity-100"
              }`}
              style={{ borderColor: "#EAEAEA", borderWidth: 1 }}
            >
              <AntDesign
                name="minus"
                size={24}
                color={quantity <= 1 ? "#ccc" : "black"}
              />
            </View>
          </AnimatedButton>
          <Text className="font-bold text-[19px] min-w-[30px] text-center">
            {quantity}
          </Text>
          <AnimatedButton onPress={handleIncreaseQuantity}>
            <View
              className="w-[40px] h-[40px] rounded-[100px] flex justify-center items-center"
              style={{ borderColor: "#EAEAEA", borderWidth: 1 }}
            >
              <AntDesign name="plus" size={24} color="black" />
            </View>
          </AnimatedButton>
        </View>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleAddToCart}
          disabled={isAdding}
          style={{
            backgroundColor: isAdding ? "#ccc" : colors.primary,
            opacity: isAdding ? 0.7 : 1,
          }}
          className="h-[52px] flex-1 ml-4 rounded-[100px] flex flex-row justify-center items-center gap-2"
        >
          <Image
            source={ShoppingCar}
            className="w-[24px] h-[24px]"
            style={{ tintColor: "#fff" }}
          />
          <Text className="font-semibold text-[#fff]">
            {isAdding
              ? "Adicionando..."
              : `Adicionar • R$ ${totalPrice.toFixed(2).replace(".", ",")}`}
          </Text>
        </TouchableOpacity>
      </View>
      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={[400]}
        backdropComponent={renderBackdrop}
      >
        <BottomSheetView
          style={{
            flex: 1,
            paddingHorizontal: 24,
            paddingTop: 20,
            paddingBottom: 30,
            alignItems: "center",
          }}
        >
          <View className="w-[70px] h-[70px] rounded-full bg-green-100 flex justify-center items-center">
            <AntDesign name="check" size={50} color="#22c55e" />
          </View>
          <Text className="text-[24px] mt-[30px] font-[sen-semiBold] text-[#101010]">
            Sucesso!
          </Text>
          <Text className="text-[#878787] font-[inter-regular] mt-3 text-center text-[17px]">
            {addedProductName} adicionado ao carrinho
          </Text>
          <View className="w-full mt-[40px] gap-3">
            <AnimatedButton onPress={handleViewCart}>
              <View
                className="h-[56px] rounded-[10px] w-full flex justify-center items-center"
                style={{ backgroundColor: colors.primary }}
              >
                <Text className="text-[#fff] text-[18px] font-semibold">Ver carrinho</Text>
              </View>
            </AnimatedButton>
            <AnimatedButton onPress={handleContinueShopping}>
              <View className="h-[56px] rounded-[10px] w-full flex justify-center items-center border border-gray-300">
                <Text className="text-[#101010] text-[18px] font-semibold">Continuar comprando</Text>
              </View>
            </AnimatedButton>
          </View>
        </BottomSheetView>
      </BottomSheet>
    </SafeAreaView>
  );
};

export default FoodDetailScreen;
