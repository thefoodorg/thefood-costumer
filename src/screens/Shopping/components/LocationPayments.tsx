import { useNavigation, useTheme } from "@react-navigation/native";

import { FC } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import chevronRight from "@assets/icon/chevron-right.png";
import IconLocation from "@assets/icon/location.png";
import { DeliveryAddress } from "@models/delivery-address.model";
import { Payment } from "@models/payment.model";
import { Navigation } from "src/types/RootStackParamList";
import { AppRoutes } from "@constantes/routes";

interface Props {
  data: { addres: DeliveryAddress; payments: Payment };
}

const LocationPaymentsComponent: FC<Props> = ({ data }) => {
  const { colors } = useTheme();
  const navigation = useNavigation<Navigation>();

  return (
    <View className="w-full  rounded-[20px] bg-[#fff] ">
      <View className="p-4 pt-6 pb-6 border-b border-[#ddd] relative">
        <Text className="font-semibold text-[17px]">Local para entrega</Text>
        <View className="flex flex-row gap-1 justify-start mt-2">
          <Image
            source={IconLocation}
            className="w-[20px] h-[20px]"
            style={{ tintColor: "#000" }}
          />
          <Text className="text-[17px]">{`${data.addres.street}, ${data.addres.number}, ${data.addres.city}, ${data.addres.state}`}</Text>
        </View>
        <View className="absolute right-0 rounded-tr-[20px] top-0 w-[50px] h-[90px] flex justify-center items-center">
          <Image source={chevronRight} className="w-[35px] h-[35px]" />
        </View>
      </View>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => navigation.navigate(AppRoutes.PAYMENT_METHOD)}
        className="p-4 "
      >
        <Text className="text-[17px] font-semibold text-[#000]">Pagamento</Text>
        <View className="flex flex-row gap-1 justify-start mt-2">
          <View className="flex justify-center items-center">
            {getPaymentOptions(data.payments.method).brands && (
              <Image
                source={getImageCard["Visa"]}
                className="w-[20px] h-[20px] me-[4px]"
              />
            )}
          </View>
          <View>
            <Text className="text-[14px] ">
              {getPaymentOptions(data.payments.method).name}
            </Text>

            {getPaymentOptions(data.payments.method).brands && (
              <Text className="text-[17px] ">
                {getPaymentOptions(data.payments.method).brands?.[0]}
              </Text>
            )}
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const getPaymentOptions = (method: any) => {
  switch (method) {
    case "credit_card":
      return {
        type: "credit_card",
        brands: ["Visa", "MasterCard", "Elo", "Amex", "Hipercard"],
        name: "Crédito",
      };
    case "debit_card":
      return {
        type: "debit_card",
        brands: ["Visa", "MasterCard", "Elo"],
        name: "Debito",
      };
    case "pix":
      return { type: "pix" };
    case "cash":
      return { type: "cash", name: "Dinheiro" };
    default:
      return { type: "unknown" };
  }
};

const getImageCard: Record<string, any> = {
  Visa: require("@assets/card/visa.png"),
  MasterCard: require("@assets/card/mastercard.png"),
  Elo: require("@assets/card/elo.png"),
  Hipercard: require("@assets/card/hipercard.png"),
};

export default LocationPaymentsComponent;
