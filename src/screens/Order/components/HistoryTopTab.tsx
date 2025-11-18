import { View, Text, FlatList } from "react-native";
import { useOrders } from "../../../contexts/OrderContext";
import OrderCard from "./OrderCard";

const HistoryTopTab = () => {
  const { orders } = useOrders();

  const historyOrders = orders.filter((order) => 
    order.status === "delivered" || order.status === "cancelled"
  );

  if (historyOrders.length === 0) {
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
          Nenhum pedido no histórico
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      contentContainerStyle={{ padding: 16 }}
      data={historyOrders}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <OrderCard order={item} isfinished={true} />}
    />
  );
};

export default HistoryTopTab;
