import { Image, Text, View } from "react-native";

const NoCard = () => {
  return (
    <View className="bg-[#F7F8F9] rounded-[8px] h-[257px] mt-[20px] flex justify-center items-center">
      <Image source={require("@assets/no-card.png")} />
      <View className="w-[80%] mt-[15px]">
        <Text className="text-center text-[#32343E] font-[sen-bold] text-[17px]">
          Nenhum cartão adicionado
        </Text>
        <Text className="text-center mt-2 text-[#2D2D2D] font-[sen-regular]">
          Você pode adicionar um mastercard e salvá-lo para mais tarde
        </Text>
      </View>
    </View>
  );
};

export default NoCard;
