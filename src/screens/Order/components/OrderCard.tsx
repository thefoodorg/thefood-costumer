import AnimatedButton from "@components/AnimatedButton";
import { useTheme } from "@react-navigation/native";
import { FC } from "react";
import { View, Text, Image } from "react-native";

interface Prop {
  isfinished?: boolean;
}

const OrderCard: FC<Prop> = ({ isfinished }) => {
  const { colors } = useTheme();

  return (
    <View className="flex gap-4">
      <View className="flex flex-row gap-4 items-center">
        <Text className="font-[sen-regular] text-[17px]">Comida</Text>
        {isfinished && (
          <Text
            style={{ color: isfinished ? "#059C6A" : "#FF0000" }}
            className="font-[sen-bold] text-[17px]"
          >
            Finalizado
          </Text>
        )}
      </View>
      <View className="border-b border-[#ddd]"></View>
      <View>
        <View className="flex flex-row items-center">
          <Image
            source={{
              uri: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjxR4db7OkAuEjQJS1GhK7n3LLgBI3oO2MiFzFfGIZ5lHDq8zEkgOTB-5MTaxN2lkDEIj0gS_iHEWpwWhVJSYhQ1bSWPvBCeT_ZWDvoUEgtrQ6FY_y6WL5hD2hhIXJb1v4J9g1S/s16000/pizza+logo+1.jpg",
            }}
            className="w-[60px] h-[60px] rounded-[8px]"
          />
          <View className="w-[83%] ps-3">
            <View className="flex flex-row justify-between">
              <Text className="font-[sen-bold] text-[16px]">Pizza Hut</Text>
              <Text className="font-[sen-regular] text-[14px] text-[#6B6E82]">
                #162432
              </Text>
            </View>
            <View className="flex flex-row gap-3 mt-[4px]">
              <Text className="font-[sen-bold] text-[16px]">$35.25</Text>
              <View className="border border-[#CACCDA]"></View>
              {isfinished && isfinished ? (
                <Text className="font-[sen-regular] text-[14px] text-[#6B6E82]">
                  29 Jan, 12:30
                </Text>
              ) : null}
              <Text className="font-[sen-regular] text-[14px] text-[#6B6E82]">
                03 Items
              </Text>
            </View>
          </View>
        </View>
        <View className="flex flex-row gap-2 mt-3">
          <View className="flex-1">
            <AnimatedButton>
              <View
                style={{ backgroundColor: colors.primary }}
                className="flex justify-center items-center h-[45px] rounded-[8px]"
              >
                <Text className="text-[#fff]">
                  {isfinished && isfinished ? "Avaliar" : "Acompanhar pedido"}
                </Text>
              </View>
            </AnimatedButton>
          </View>

          <View className="flex-1">
            <AnimatedButton>
              <View
                className="flex justify-center items-center h-[45px] rounded-[8px]"
                style={{ borderColor: colors.primary, borderWidth: 1 }}
              >
                <Text style={{ color: colors.primary }}>
                  {isfinished && isfinished ? "Repetir pedido" : "Cancelar"}
                </Text>
              </View>
            </AnimatedButton>
          </View>
        </View>
      </View>
    </View>
  );
};

export default OrderCard;
