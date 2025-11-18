import React from 'react';
import { View, Text } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import AnimatedButton from './AnimatedButton';

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  minQuantity?: number;
}

const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onIncrease,
  onDecrease,
  minQuantity = 1,
}) => {
  const isMinimum = quantity <= minQuantity;

  return (
    <View className="flex-row flex justify-center items-center gap-2">
      <AnimatedButton onPress={onDecrease}>
        <View
          className={`w-[40px] h-[40px] rounded-[100px] flex justify-center items-center ${
            isMinimum ? "opacity-50" : "opacity-100"
          }`}
          style={{ borderColor: "#EAEAEA", borderWidth: 1 }}
        >
          <AntDesign
            name="minus"
            size={24}
            color={isMinimum ? "#ccc" : "black"}
          />
        </View>
      </AnimatedButton>
      <Text className="font-bold text-[19px] min-w-[30px] text-center">
        {quantity}
      </Text>
      <AnimatedButton onPress={onIncrease}>
        <View
          className="w-[40px] h-[40px] rounded-[100px] flex justify-center items-center"
          style={{ borderColor: "#EAEAEA", borderWidth: 1 }}
        >
          <AntDesign name="plus" size={24} color="black" />
        </View>
      </AnimatedButton>
    </View>
  );
};

export default QuantitySelector;