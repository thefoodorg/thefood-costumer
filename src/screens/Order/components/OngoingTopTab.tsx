import AnimatedButton from "@components/AnimatedButton";
import { useTheme } from "@react-navigation/native";
import { View, Text, FlatList, Image } from "react-native";
import OrderCard from "./OrderCard";

const OngoingTab = () => {
  const { colors } = useTheme();

  return (
    <FlatList
      contentContainerStyle={{ gap: 15 }}
      className="ps-[5px] pe-[5px]"
      data={[1, 2]}
      renderItem={() => <OrderCard />}
    />
  );
};

export default OngoingTab;
