import { AppRoutes } from "@constantes/routes";
import { createStackNavigator } from "@react-navigation/stack";
import CartScreen from "@screens/Card/Cart";
import CheckoutScreen from "@screens/Checkout/Checkout";
import AddressSelectScreen from "@screens/AddressSelect/AddressSelect";
import AddressCreateScreen from "@screens/AddressCreate/AddressCreate";
import PaymentSelectScreen from "@screens/PaymentSelect/PaymentSelect";
import AddCardScreen from "@screens/AddCard/AddCard";
import FinderScreen from "@screens/Finder/Finder";
import FoodDetailScreen from "@screens/FoodDetail/FoodDetail";
import PaymentMethodScreen from "@screens/PaymentMethod/PaymentMethod";
import VendorDetail from "@screens/VendorDetail/VendorDetail";
import { NotificationPermission } from "@screens/NotificationPermission";
import { PaymentProcessing } from "@screens/PaymentProcessing";
import { PixPayment } from "@screens/PixPayment";
import DeliveryTracking from "@screens/DeliveryTracking";
import { SalesDashboard, SalesList, SaleDetail } from "@screens/Sales";
import BottomTabs from "./BottomTabs";

const Stack = createStackNavigator();

const AppStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={AppRoutes.BOTTOM_TABS} component={BottomTabs} />
      <Stack.Screen name={AppRoutes.VENDOR_DETAIL} component={VendorDetail} />
      <Stack.Screen
        name={AppRoutes.FOOD_COMPLEMENT}
        component={FoodDetailScreen}
      />
      <Stack.Screen name={AppRoutes.FINDER} component={FinderScreen} />
      <Stack.Screen
        name={AppRoutes.PAYMENT_METHOD}
        component={PaymentMethodScreen}
      />
      <Stack.Screen name={AppRoutes.CART} component={CartScreen} />
      <Stack.Screen name={AppRoutes.CHECKOUT} component={CheckoutScreen} />
      <Stack.Screen name={AppRoutes.ADDRESS_SELECT} component={AddressSelectScreen} />
      <Stack.Screen name={AppRoutes.ADDRESS_CREATE} component={AddressCreateScreen} />
      <Stack.Screen name={AppRoutes.PAYMENT_SELECT} component={PaymentSelectScreen} />
      <Stack.Screen name={AppRoutes.ADD_CARD} component={AddCardScreen} />
      <Stack.Screen name={AppRoutes.NOTIFICATION_PERMISSION} component={NotificationPermission} />
      <Stack.Screen name={AppRoutes.PAYMENT_PROCESSING} component={PaymentProcessing} />
      <Stack.Screen name={AppRoutes.PIX_PAYMENT} component={PixPayment} />
      <Stack.Screen name="DeliveryTracking" component={DeliveryTracking} />
      <Stack.Screen name="SalesDashboard" component={SalesDashboard} />
      <Stack.Screen name="SalesList" component={SalesList} />
      <Stack.Screen name="SaleDetail" component={SaleDetail} />
    </Stack.Navigator>
  );
};

export default AppStack;
