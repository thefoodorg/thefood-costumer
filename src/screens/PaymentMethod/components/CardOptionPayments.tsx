import React, { useEffect } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import Animated, {
  useSharedValue,
  withSpring,
  useAnimatedStyle,
} from "react-native-reanimated";
import { useTheme } from "@react-navigation/native";
import AntDesign from "@expo/vector-icons/AntDesign";

import CashIcon from "@assets/card/Cash.png";
import VisaIcon from "@assets/card/visa.png";
import HipercardIcon from "@assets/card/hipercard.png";
import EloIcon from "@assets/card/elo.png";
import { MaterialIcons } from "@expo/vector-icons";

interface PropsCardOption {
  item: { name: string; selected: boolean };
  onPress: () => void;
}

const SeachImage: Record<string, any> = {
  PIX: <MaterialIcons name="pix" size={35} color="#32BCAD" />,
  Dinheiro: <Image source={CashIcon} />,
  Visa: <Image source={VisaIcon} />,
  Hipercard: (
    <Image
      source={HipercardIcon}
      style={{ resizeMode: "contain" }}
      className="w-[45px] h-[45px]"
    />
  ),
  Elo: (
    <Image
      source={EloIcon}
      style={{ resizeMode: "contain" }}
      className="w-[35px] h-[35px]"
    />
  ),
};

const CardOptionPayments: React.FC<PropsCardOption> = ({ item, onPress }) => {
  const { colors } = useTheme();

  const scale = useSharedValue(item.selected ? 1.05 : 1);

  const checkOpacity = useSharedValue(item.selected ? 1 : 0);

  useEffect(() => {
    scale.value = withSpring(item.selected ? 1.05 : 1);
    checkOpacity.value = withSpring(item.selected ? 1 : 0);
  }, [item.selected]);

  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    borderColor: item.selected ? colors.primary : "#F4F5F7",
    borderWidth: item.selected ? 2 : 1,
  }));

  const animatedCheckStyle = useAnimatedStyle(() => ({
    opacity: checkOpacity.value,
    transform: [{ scale: checkOpacity.value }],
  }));

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      className="pt-[10px]"
    >
      <Animated.View
        style={animatedCardStyle}
        className="w-[85px] h-[76px] bg-[#F4F5F7] flex justify-center items-center rounded-[8px] relative"
      >
        <Animated.Image
          source={require("@assets/icon/circle-check.png")}
          style={[
            {
              width: 25,
              height: 25,
              tintColor: colors.primary,
              position: "absolute",
              top: -10,
              right: -7,
              backgroundColor: "#fff",
              borderRadius: 50,
            },
            animatedCheckStyle,
          ]}
        />

        {SeachImage[item.name]}
      </Animated.View>
      <Text className="w-full text-center mt-2">{item.name}</Text>
    </TouchableOpacity>
  );
};

export default CardOptionPayments;
