import React, { useEffect } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import Animated, {
  useSharedValue,
  withSpring,
  useAnimatedStyle,
} from "react-native-reanimated";
import { useTheme } from "@react-navigation/native";
import AntDesign from "@expo/vector-icons/AntDesign";

interface PropsCardOption {
  item: { name: string; selected: boolean };
  onPress: () => void;
}

const SeachImage: Record<string, any> = {
  Dinheiro: <Image source={require("@assets/card/Cash.png")} />,
  Visa: <Image source={require("@assets/card/visa-2.png")} />,
  Hipercard: (
    <Image
      source={require("@assets/card/hipercard.png")}
      style={{ resizeMode: "contain" }}
      className="w-[45px] h-[45px]"
    />
  ),
  Elo: (
    <Image
      source={require("@assets/card/elo.png")}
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
