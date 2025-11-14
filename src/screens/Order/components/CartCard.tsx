import { CartItem } from "@hooks/useCart";
import { FC } from "react";
import { View, Text, Image } from "react-native";

interface Props {
  item: CartItem;
}

const CartCard: FC<Props> = ({ item }) => {
  return (
    <View className="bg-[#fff] p-3 ps-4 rounded-[20px] flex flex-row mb-2 gap-3">
      <View className="flex justify-center items-center">
        <Image
          source={{ uri: "https://via.placeholder.com/75x75?text=Produto" }}
          className="w-[75px] rounded-[10px] h-[75px]"
        />
      </View>
      <View className="flex justify-between">
        <View>
          <Text className="text-[17px]">{item.product.name}</Text>
          <Text className="text-[grey] text-[14px]">{item.product.description}</Text>
        </View>
        <View className="mt-2 w-[85%] flex flex-row justify-between items-center">
          <Text className="text-[19px] font-bold">
            {`R$ ${item.product.price.toFixed(2).replace(".", ",")}`}
          </Text>
          <View className="flex flex-row gap-2 items-center">
            <Text className="font-[inter-semibold] text-[16px] text-center">
              {item.quantity}x
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default CartCard;