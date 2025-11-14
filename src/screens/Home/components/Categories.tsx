import { useTheme } from "@react-navigation/native";
import { View, Text, FlatList, Image } from "react-native";

const Categories = () => {
  const { colors } = useTheme();

  const DATA = [
    {
      id: "1",
      title: "Comida",
      image: require("@assets/Fork-Knife--Streamline-Sharp.png"),
    },
    {
      id: "2",
      title: "Bebidas",
      image: require("@assets/Beer-Pitch--Streamline-Sharp.png"),
    },
    {
      id: "3",
      title: "Sobremesas",
      image: require("@assets/Ice-Cream-1--Streamline-Sharp.png"),
    },
    {
      id: "4",
      title: "Supermercado",
      image: require("@assets/Juice--Streamline-Sharp.png"),
    },
    {
      id: "5",
      title: "Promoções",
      image: require("@assets/Discount-Percent-Badge--Streamline-Sharp.png"),
    },
  ];

  return (
    <View className="mt-6 mb-4">
      <View className="flex-row justify-between items-center">
        <Text style={{ color: colors.text }} className="text-[16px]">
          Categorias
        </Text>
        <Text style={{ color: colors.primary }}>Ver tudo</Text>
      </View>

      <FlatList
        data={DATA}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingVertical: 10 }}
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: colors.card,
              boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.11)",
            }}
            className="h-[55px]  pe-[24px] ps-[24px] gap-2 rounded-[100px] flex justify-center items-center flex-row me-3"
          >
            <Image source={item.image} className="w-[28px] h-[28px]" />
            <Text style={{ color: colors.text }}>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default Categories;
