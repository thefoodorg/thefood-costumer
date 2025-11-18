import {
  SafeAreaView,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useState, useEffect } from "react";
import { useNavigation, useTheme } from "@react-navigation/native";
import Animated, {
  useSharedValue,
  withTiming,
  useAnimatedStyle,
  interpolateColor,
} from "react-native-reanimated";
import HeaderComponent from "@components/Header";
import AnimatedButton from "@components/AnimatedButton";
import { Navigation } from "src/types/RootStackParamList";
import { getCardBrand } from "@util/cardUtils";
import { usePayment } from "@contexts/PaymentContext";
import creditCardType from "credit-card-type";

const AddCardScreen = () => {
  const { colors } = useTheme();
  const navigation = useNavigation<Navigation>();
  const { addCard } = usePayment();

  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [isCvvFocused, setIsCvvFocused] = useState(false);

  const cardBrand = getCardBrand(cardNumber);
  const cardInfo = creditCardType(cardNumber)[0];

  const colorAnimation = useSharedValue(0);
  const flipAnimation = useSharedValue(0);

  useEffect(() => {
    colorAnimation.value = withTiming(cardBrand ? 1 : 0, { duration: 500 });
  }, [cardBrand]);

  useEffect(() => {
    flipAnimation.value = withTiming(isCvvFocused ? 1 : 0, { duration: 600 });
  }, [isCvvFocused]);

  const formatCardNumber = (text: string) => {
    const cleaned = text.replace(/\s/g, "");
    const match = cleaned.match(/.{1,4}/g);
    return match ? match.join(" ") : cleaned;
  };

  const formatExpiryDate = (text: string) => {
    const cleaned = text.replace(/\D/g, "");
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + "/" + cleaned.substring(2, 4);
    }
    return cleaned;
  };

  const handleCardNumberChange = (text: string) => {
    const cleaned = text.replace(/\s/g, "");
    if (cleaned.length <= 16) {
      setCardNumber(cleaned);
    }
  };

  const handleExpiryChange = (text: string) => {
    const cleaned = text.replace(/\D/g, "");
    if (cleaned.length <= 4) {
      setExpiryDate(cleaned);
    }
  };

  const handleCvvChange = (text: string) => {
    const cleaned = text.replace(/\D/g, "");
    const maxLength = cardInfo?.code?.size || 3;
    if (cleaned.length <= maxLength) {
      setCvv(cleaned);
    }
  };

  const animatedCardStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      colorAnimation.value,
      [0, 1],
      [colors.primary, cardBrand?.color || colors.primary]
    );

    return {
      backgroundColor,
      transform: [
        {
          rotateY: `${flipAnimation.value * 180}deg`,
        },
      ],
    };
  });

  const frontCardStyle = useAnimatedStyle(() => ({
    opacity: flipAnimation.value < 0.5 ? 1 : 0,
  }));

  const backCardStyle = useAnimatedStyle(() => ({
    opacity: flipAnimation.value >= 0.5 ? 1 : 0,
    transform: [{ rotateY: "180deg" }],
  }));

  const validateCard = () => {
    if (!cardNumber || cardNumber.length < 13) {
      Alert.alert("Erro", "Número do cartão inválido");
      return false;
    }
    if (!cardName.trim()) {
      Alert.alert("Erro", "Nome do titular é obrigatório");
      return false;
    }
    if (!expiryDate || expiryDate.length < 4) {
      Alert.alert("Erro", "Data de validade inválida");
      return false;
    }
    if (!cvv || cvv.length < 3) {
      Alert.alert("Erro", "CVV inválido");
      return false;
    }
    return true;
  };

  const handleSaveCard = () => {
    if (validateCard()) {
      addCard({
        cardNumber,
        cardName,
        expiryDate,
      });
      Alert.alert("Sucesso", "Cartão adicionado com sucesso!", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#fff]">
      <View className="px-4 py-2">
        <HeaderComponent title="Adicionar Cartão" noBack={false} />
      </View>

      <KeyboardAvoidingView 
        className="flex-1" 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 100 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="flex-1 px-4 pt-3">
            {/* Preview do Cartão */}
            <Animated.View
              className="rounded-[20px] mb-8 h-[200px] relative"
              style={[
                animatedCardStyle,
                {
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 8,
                  elevation: 8,
                },
              ]}
            >
              {/* Frente do Cartão */}
              <Animated.View
                className="absolute inset-0 rounded-[20px] p-6 justify-between h-full"
                style={frontCardStyle}
              >
                <View className="flex-row justify-between items-start w-full">
                  <Text className="text-white text-[16px] font-medium">
                    {cardName || "NOME DO TITULAR"}
                  </Text>
                  {cardBrand && (
                    <Image
                      source={cardBrand.icon}
                      style={{ width: 50, height: 32 }}
                      resizeMode="contain"
                    />
                  )}
                </View>

                <View>
                  <Text className="text-white text-[20px] font-mono tracking-wider mb-4">
                    {formatCardNumber(cardNumber) || "**** **** **** ****"}
                  </Text>
                  <View className="flex-row justify-between">
                    <Text className="text-white text-[14px]">
                      {formatExpiryDate(expiryDate) || "MM/AA"}
                    </Text>
                    <Text className="text-white text-[12px] opacity-80">
                      Válido até
                    </Text>
                  </View>
                </View>
              </Animated.View>

              {/* Verso do Cartão */}
              <Animated.View
                className="absolute inset-0 rounded-[20px] p-6 justify-between"
                style={backCardStyle}
              >
                <View className="h-8 bg-black mt-4" />
                <View className="flex-1 justify-center items-end pr-8">
                  <View className="bg-white rounded p-2 w-16">
                    <Text className="text-black text-center font-mono">
                      {cvv || "***"}
                    </Text>
                  </View>
                  <Text className="text-white text-[12px] mt-2">CVV</Text>
                </View>
              </Animated.View>
            </Animated.View>

            {/* Formulário */}
            <View className="mt-6">
              <View className="mb-4">
                <Text className="text-[16px] font-medium mb-2 text-gray-700">
                  Número do Cartão
                </Text>
                <TextInput
                  className="bg-gray-50 rounded-[15px] p-4 text-[16px]"
                  placeholder="0000 0000 0000 0000"
                  value={formatCardNumber(cardNumber)}
                  onChangeText={handleCardNumberChange}
                  keyboardType="numeric"
                  maxLength={19}
                />
              </View>

              <View className="mb-4">
                <Text className="text-[16px] font-medium mb-2 text-gray-700">
                  Nome do Titular
                </Text>
                <TextInput
                  className="bg-gray-50 rounded-[15px] p-4 text-[16px]"
                  placeholder="Nome como está no cartão"
                  value={cardName}
                  onChangeText={setCardName}
                  autoCapitalize="characters"
                />
              </View>

              <View className="flex-row gap-4">
                <View className="flex-1">
                  <Text className="text-[16px] font-medium mb-2 text-gray-700">
                    Validade
                  </Text>
                  <TextInput
                    className="bg-gray-50 rounded-[15px] p-4 text-[16px]"
                    placeholder="MM/AA"
                    value={formatExpiryDate(expiryDate)}
                    onChangeText={handleExpiryChange}
                    keyboardType="numeric"
                    maxLength={5}
                  />
                </View>

                <View className="flex-1">
                  <Text className="text-[16px] font-medium mb-2 text-gray-700">
                    CVV
                  </Text>
                  <TextInput
                    className="bg-gray-50 rounded-[15px] p-4 text-[16px]"
                    placeholder="123"
                    value={cvv}
                    onChangeText={handleCvvChange}
                    onFocus={() => setIsCvvFocused(true)}
                    onBlur={() => setIsCvvFocused(false)}
                    keyboardType="numeric"
                    maxLength={4}
                    secureTextEntry
                  />
                </View>
              </View>
            </View>
          </View>

          <View className="px-4 pb-4 mt-8">
            <AnimatedButton onPress={handleSaveCard}>
              <View
                style={{ backgroundColor: colors.primary }}
                className="h-[56px] rounded-[100px] w-full flex justify-center items-center"
              >
                <Text className="text-white text-[18px] font-semibold">
                  Salvar Cartão
                </Text>
              </View>
            </AnimatedButton>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AddCardScreen;