import { CartItem, useCart } from "@hooks/useCart";
import { FC } from "react";
import { View, Text, Image } from "react-native";
import QuantitySelector from "@components/QuantitySelector";

interface Props {
  item: CartItem;
}

const CartCard: FC<Props> = ({ item }) => {
  const { addItem, decreaseQuantity } = useCart();
  return (
    <View className="bg-[#fff] p-3 ps-4 rounded-[20px] flex flex-row mb-2 gap-3">
      <View className="flex justify-center items-center">
        <Image
          source={{ uri: "https://via.placeholder.com/75x75?text=Produto" }}
          className="w-[75px] rounded-[10px] h-[75px]"
        />
      </View>
      <View className="flex justify-between flex-1">
        <View className="flex-1 pr-2">
          <Text className="text-[17px]" numberOfLines={1} ellipsizeMode="tail">
            {item.product.name}
          </Text>
          <Text
            className="text-[grey] text-[14px]"
            numberOfLines={2}
            ellipsizeMode="tail"
          >
            {item.product.description}
          </Text>
        </View>
        <View className="mt-2 flex flex-row justify-between items-center">
          <Text className="text-[19px] font-bold">
            {`R$ ${item.product.price.toFixed(2).replace(".", ",")}`}
          </Text>
          <QuantitySelector
            quantity={item.quantity}
            onIncrease={() => addItem(item.product, 1)}
            onDecrease={() => decreaseQuantity(item.product.id)}
          />
        </View>
      </View>
    </View>
  );
};

export default CartCard;
