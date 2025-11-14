import { AppRoutes } from "@constantes/routes";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import VendorDetail from "@screens/VendorDetail/VendorDetail";
import BottomTabs from "./BottomTabs";
import FoodDetailScreen from "@screens/FoodDetail/FoodDetail";
import OrderScreen from "@screens/Order/Order";
import { createStackNavigator } from "@react-navigation/stack";
import FinderScreen from "@screens/Finder/Finder";
import PaymentMethodScreen from "@screens/PaymentMethod/PaymentMethod";
import OnboardingScreen from "@screens/Onboarding/Onboarding";

const Stack = createStackNavigator();

const AppStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={AppRoutes.BOTTOM_TABS} component={BottomTabs} />
      <Stack.Screen
        name={AppRoutes.VENDOR_DETAIL}
        component={VendorDetail}
      />
      <Stack.Screen
        name={AppRoutes.FOOD_COMPLEMENT}
        component={FoodDetailScreen}
      />
      <Stack.Screen name={AppRoutes.FINDER} component={FinderScreen} />
      <Stack.Screen
        name={AppRoutes.PAYMENT_METHOD}
        component={PaymentMethodScreen}
      />
    </Stack.Navigator>
  );
};

export default AppStack;
