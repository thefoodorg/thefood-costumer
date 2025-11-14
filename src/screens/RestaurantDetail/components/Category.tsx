import AnimatedButton from "@components/AnimatedButton";
import { useTheme } from "@react-navigation/native";
import { FC } from "react";

import { FlatList, View, Text } from "react-native";

const RenderCatergory = ({
  item,
  onPress,
}: {
  item: { id: string; name: string; active: boolean };
  onPress: (name: string) => void;
}) => {
  const { colors } = useTheme();

  return (
    <AnimatedButton onPress={() => onPress(item.name)}>
      <View
        style={
          item.active
            ? { backgroundColor: colors.primary }
            : {
                backgroundColor: "#fff",
                borderColor: "#EDEDED",
              }
        }
        className=" pt-4 pb-4 ps-12 pe-12 rounded-[100px] border border-[#fff]"
      >
        <Text style={{ color: item.active ? "#fff" : "#000" }}>
          {item.name}
        </Text>
      </View>
    </AnimatedButton>
  );
};

interface Prop {
  onPress: (name: string) => void;
  data?: { id: string; name: string; active: boolean }[];
}

const Category: FC<Prop> = ({ onPress, data }) => {
  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 10, marginTop: 15 }}
      data={data}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item, index }) => (
        <RenderCatergory onPress={onPress} key={index} item={item} />
      )}
    />
  );
};

export default Category;
