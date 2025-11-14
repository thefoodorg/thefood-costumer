import HeaderComponent from "@components/Header";
import { SafeAreaView, View } from "react-native";
import ListOptionsPayments from "./components/ListOptionsPayments";
import ShowSelectedCard from "./components/ShowSelectedCard";
import ButtonAddCard from "./components/ButtonAddCard";
import NoCard from "./components/NoCard";

const PaymentMethodScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-[#fff]">
      <View className="flex-1 pt-[0px] ps-[20px] pe-[20px] ">
        <HeaderComponent colorBack={"#fff"} noBack={false} title="Pagamento" />
        <ListOptionsPayments />
        {/* <ShowSelectedCard /> */}
        <NoCard />
        <ButtonAddCard marginTop={20} />
      </View>
    </SafeAreaView>
  );
};

export default PaymentMethodScreen;
