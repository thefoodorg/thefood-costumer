import { View, Text } from "react-native";
import { useCart } from "@hooks/useCart";

const IndicatorBox = () => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  if (totalItems === 0) {
    return null;
  }

  return (
    <View
      style={{ marginLeft: 25, top: -5 }}
      className="w-[20px] h-[20px] flex justify-center items-center bg-[red] absolute rounded-[100px] z-10"
    >
      <Text className="text-[#fff] text-[12px] font-bold">{totalItems}</Text>
    </View>
  );
};

export default IndicatorBox;
