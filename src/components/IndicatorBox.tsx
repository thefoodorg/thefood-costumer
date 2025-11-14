import { useState } from "react";
import { View, Text } from "react-native";

const IndicatorBox = () => {
  const [qtd, setQtd] = useState(1);

  return (
    <View
      style={{ marginLeft: 25, top: -3, display: qtd > 0 ? "flex" : "none" }}
      className="p-1 w-[16px] h-[16px] flex justify-center items-center bg-[red] absolute rounded-[100px] z-10"
    >
      <Text className="text-[#fff] text-[10px]">{qtd}</Text>
    </View>
  );
};

export default IndicatorBox;
