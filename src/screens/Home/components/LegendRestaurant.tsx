import { useTheme } from "@react-navigation/native";
import { View, Text } from "react-native";

const LegendRestaurant = () => {
  const { colors } = useTheme();

  return (
    <View className="flex-row justify-between items-center mb-3">
      <Text style={{ color: colors.text }} className="text-[16px]">
        Restaurantes Abertos
      </Text>
      <Text style={{ color: colors.primary }}>Ver tudo</Text>
    </View>
  );
};

export default LegendRestaurant;
