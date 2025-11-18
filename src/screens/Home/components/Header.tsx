import React from "react";
import { View, Image, Text, TouchableOpacity } from "react-native";
import AlertIcon from "@assets/icon/alert-card.png";
import CartIcon from "@assets/icon/Cart.png";
import LocationIcon from "@assets/icon/location-tow.png";
import LocationDown from "@assets/icon/chevron-down.png";
import { useNavigation, useTheme } from "@react-navigation/native";
import IndicatorBox from "@components/IndicatorBox";
import { Navigation } from "src/types/RootStackParamList";
import { AppRoutes } from "@constantes/routes";

const Header = () => {
  const { colors, dark } = useTheme();
  const navigation = useNavigation<Navigation>();

  return (
    <View className="w-[100%] flex-row justify-between items-center">
      <View className="flex-row items-center gap-3">
        <Image className="w-[45px] h-[45px]" source={LocationIcon} />
        <TouchableOpacity activeOpacity={0.7}>
          <Text
            style={{ color: colors.primary }}
            className="font-[OpenSans-bold] text-[15px]"
          >
            Delivery To
          </Text>
          <View className="flex-row items-center gap-1">
            <Text className="text-[#676767]">Halal Lab office</Text>
            <Image source={LocationDown} className="w-[10px] h-[7px]" />
          </View>
        </TouchableOpacity>
      </View>
      <View className="flex flex-row gap-2">
        <TouchableOpacity activeOpacity={0.7}>
          <Image className="w-[45px] h-[45px]" source={AlertIcon} />
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.navigate(AppRoutes.CART)}
          className="relative"
        >
          <IndicatorBox />
          <Image className="w-[45px] h-[45px]" source={CartIcon} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;
