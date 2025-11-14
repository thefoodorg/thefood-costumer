import HeaderComponent from "@components/Header";
import { useTheme } from "@react-navigation/native";
import { SafeAreaView, View } from "react-native";
import ShppingCar from "./components/ShppingCar";

const FinderScreen = () => {
  const { colors } = useTheme();

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <View className="ps-[16px] pe-[16px]">
        <HeaderComponent title="Pesquisar" content={<ShppingCar />} />
      </View>
    </SafeAreaView>
  );
};

export default FinderScreen;
