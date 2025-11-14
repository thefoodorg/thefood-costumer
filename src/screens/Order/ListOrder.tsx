import HeaderComponent from "@components/Header";
import { useTheme } from "@react-navigation/native";
import { SafeAreaView, View } from "react-native";
import { useState } from "react";
import SwipeTabs from "@components/ui/SwipeTabs";
import { Text } from "react-native";
import OngoingTab from "./components/OngoingTopTab";
import HistoryTopTab from "./components/HistoryTopTab";

const ListOrderScreen = () => {
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState<number>(1);

  const tabs = [
    {
      id: 1,
      title: "Em andamento",
      content: <OngoingTab />,
    },
    {
      id: 2,
      title: "Finalizados",
      content: <HistoryTopTab />,
    },
  ];

  return (
    <SafeAreaView
      style={{ backgroundColor: colors.background }}
      className="flex-1"
    >
      <View className="ps-[16px] pe-[16px]">
        <HeaderComponent title="Meus Pedidos" />
      </View>
      <View className="mt-2">
        <View className=" h-full">
          <SwipeTabs tabs={tabs} />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ListOrderScreen;
