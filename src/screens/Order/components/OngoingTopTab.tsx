import { useTheme } from "@react-navigation/native";
import { View, Text, FlatList } from "react-native";
import OrderCard from "./OrderCard";
import { useOrders } from "../../../contexts/OrderContext";

const OngoingTab = () => {
  const { colors } = useTheme();
  const { orders } = useOrders();

  const ongoingOrders = orders.filter((order) => 
    order.status !== "delivered" && order.status !== "cancelled"
  );
  
  console.log('📋 [ONGOING_TAB] Total orders:', orders.length);
  console.log('📋 [ONGOING_TAB] Ongoing orders:', ongoingOrders.length);
  console.log('📋 [ONGOING_TAB] Orders status:', orders.map(o => ({ id: o.id, status: o.status, paymentMethod: o.paymentMethod })));

  if (ongoingOrders.length === 0) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: 32,
        }}
      >
        <Text style={{ fontSize: 16, color: "#6B7280", textAlign: "center" }}>
          Nenhum pedido em andamento
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      contentContainerStyle={{ padding: 1 }}
      data={ongoingOrders}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <OrderCard order={item} />}
    />
  );
};

export default OngoingTab;
