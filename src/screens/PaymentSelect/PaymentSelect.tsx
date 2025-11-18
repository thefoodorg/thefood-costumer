import {
  SafeAreaView,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { useState } from "react";
import { useNavigation, useTheme } from "@react-navigation/native";
import * as Haptics from 'expo-haptics';
import HeaderComponent from "@components/Header";
import AnimatedButton from "@components/AnimatedButton";
import BottomSheet from "@components/BottomSheet";
import { Navigation } from "src/types/RootStackParamList";
import { AppRoutes } from "@constantes/routes";
import {
  CreditCard,
  Smartphone,
  Banknote,
  Plus,
  Trash2,
} from "lucide-react-native";
import { getCardBrand } from "@util/cardUtils";
import { usePayment } from "@contexts/PaymentContext";

const PaymentSelectScreen = () => {
  const { colors } = useTheme();
  const navigation = useNavigation<Navigation>();
  const { paymentMethods, selectMethod, removeCard } = usePayment();
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const [selectedCard, setSelectedCard] = useState<any>(null);

  const handleSelectMethod = (selectedId: number) => {
    selectMethod(selectedId);
  };

  const handleLongPress = (method: any) => {
    console.log("Long press detectado:", method.type);
    if (method.type === "credit") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setSelectedCard(method);
      setShowBottomSheet(true);
    }
  };

  const handleRemoveCard = () => {
    if (selectedCard) {
      removeCard(selectedCard.id);
      setShowBottomSheet(false);
      setSelectedCard(null);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#fff]">
      <View className="px-4 py-2">
        <HeaderComponent title="Método de Pagamento" noBack={false} />
      </View>

      <ScrollView className="flex-1 px-4 mt-3">
        {paymentMethods.map((method) => {
          const IconComponent =
            method.icon ||
            (method.type === "pix"
              ? Smartphone
              : method.type === "cash"
                ? Banknote
                : CreditCard);
          const cardBrand = method.cardNumber
            ? getCardBrand(method.cardNumber)
            : null;

          return (
            <TouchableOpacity
              key={method.id}
              className={`bg-gray-50 rounded-[20px] p-4 mb-3 ${
                method.selected ? "border-2" : "border border-gray-200"
              }`}
              style={{
                borderColor: method.selected ? colors.primary : "#E5E7EB",
              }}
              activeOpacity={0.7}
              onPress={() => handleSelectMethod(method.id)}
              onLongPress={() => handleLongPress(method)}
              delayLongPress={500}
            >
              <View className="flex-row items-center">
                {cardBrand ? (
                  <Image
                    source={cardBrand.icon}
                    style={{ width: 32, height: 20 }}
                    resizeMode="contain"
                  />
                ) : (
                  <IconComponent
                    size={24}
                    color={method.selected ? colors.primary : "#9CA3AF"}
                  />
                )}
                <View className="flex-1 ml-3">
                  <Text
                    className={`text-[16px] font-bold ${
                      method.selected ? "text-gray-800" : "text-gray-600"
                    }`}
                  >
                    {method.title}
                  </Text>
                  <Text className="text-[14px] text-gray-500 mt-1">
                    {method.details}
                  </Text>
                </View>
                {method.selected && (
                  <View
                    className="w-5 h-5 rounded-full"
                    style={{ backgroundColor: colors.primary }}
                  >
                    <Text className="text-white text-center text-[12px] leading-5">
                      ✓
                    </Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity
          className="bg-white rounded-[15px] p-3 mb-4 border border-gray-200"
          activeOpacity={0.7}
          onPress={() => {
            console.log("Navegando para ADD_CARD");
            navigation.navigate(AppRoutes.ADD_CARD);
          }}
        >
          <View className="flex-row items-center justify-center">
            <Plus size={18} color="#9CA3AF" />
            <Text className="text-[14px] font-medium ml-2 text-gray-500">
              Adicionar Cartão
            </Text>
          </View>
        </TouchableOpacity>
      </ScrollView>

      <View className="px-4 pb-4">
        <AnimatedButton onPress={() => navigation.goBack()}>
          <View
            style={{ backgroundColor: colors.primary }}
            className="h-[56px] rounded-[100px] w-full flex justify-center items-center"
          >
            <Text className="text-white text-[18px] font-semibold">
              Confirmar Método
            </Text>
          </View>
        </AnimatedButton>
      </View>

      {/* Bottom Sheet */}
      <BottomSheet
        visible={showBottomSheet}
        onClose={() => setShowBottomSheet(false)}
        title=""
      >
        <TouchableOpacity
          className="bg-red-50 rounded-[15px] flex-row items-center justify-center"
          onPress={handleRemoveCard}
          activeOpacity={0.7}
        >
          <Text className="text-red-500 font-medium text-[16px]">
            Remover Cartão
          </Text>
        </TouchableOpacity>

        <View className="h-[1px] bg-gray-200 my-4" />

        <TouchableOpacity
          className="bg-gray-100 rounded-[15px] p-4 flex-row items-center justify-center"
          onPress={() => setShowBottomSheet(false)}
          activeOpacity={0.7}
        >
          <Text className="text-gray-600 font-medium text-[16px]">
            Cancelar
          </Text>
        </TouchableOpacity>
      </BottomSheet>
    </SafeAreaView>
  );
};

export default PaymentSelectScreen;
