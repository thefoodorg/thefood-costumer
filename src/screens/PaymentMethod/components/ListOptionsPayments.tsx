import { useTheme } from "@react-navigation/native";
import { FlatList, Image, View, Text } from "react-native";
import CardOptionPayments from "./CardOptionPayments";
import { ITEMS } from "../mock/data";
import { useState } from "react";
import { Items } from "../types/items";

const ListOptionsPayments = () => {
  const [data, setData] = useState<Items[]>(ITEMS);

  const handleSelected = (item: Items) => {
    setData((prev) =>
      prev.map((i) => ({
        ...i,
        selected: i.id === item.id,
      }))
    );
  };

  return (
    <View className="mt-4">
      <FlatList
        horizontal
        contentContainerStyle={{ gap: 10, paddingLeft: 10, paddingRight: 10 }}
        showsHorizontalScrollIndicator={false}
        data={data}
        renderItem={({ item, index }) => (
          <CardOptionPayments
            item={item}
            onPress={() => handleSelected(item)}
          />
        )}
      />
    </View>
  );
};

export default ListOptionsPayments;
