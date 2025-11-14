import { useTheme } from "@react-navigation/native";
import { Image, View, Text } from "react-native";

const ShppingCar = () => {
  const { colors } = useTheme();

  return (
    <View className="w-[45px] h-[45px] rounded-[100px] flex justify-center items-center bg-[#181C2E]">
      <View
        style={{ backgroundColor: colors.primary, top: -5, right: -5 }}
        className="w-[25px] h-[25px] rounded-[100px] absolute z-10 flex justify-center items-center"
      >
        <Text className="font-[sen-bold] text-[12px] text-[#fff]">0</Text>
      </View>
      <Image
        source={require("@assets/icon/shopping-car.png")}
        style={{ tintColor: "#fff" }}
        className="w-[24px] h-[24px]"
      />
    </View>
  );
};

export default ShppingCar;
