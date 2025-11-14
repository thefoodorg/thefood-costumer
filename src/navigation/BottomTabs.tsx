import DeliveryTabBar from "@components/DeliveryTabBar";
import { TabRoutes } from "@constantes/routes";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import FavoriteScreen from "@screens/Favorite/Favorite";
import HomeScreen from "@screens/Home/Home";
import ListOrderScreen from "@screens/Order/ListOrder";
import OrderScreen from "@screens/Order/Order";
import ProfileScreen from "@screens/Profile/Profile";
import CartScreen from "@screens/Shopping/Cart";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <DeliveryTabBar {...props} />}
    >
      <Tab.Screen name={TabRoutes.HOME} component={HomeScreen} />
      <Tab.Screen name={TabRoutes.CART} component={CartScreen} />
      <Tab.Screen name={TabRoutes.LIST_ORDER} component={ListOrderScreen} />
      {/* <Tab.Screen name={TabRoutes.FAVORITE} component={FavoriteScreen} /> */}
      <Tab.Screen name={TabRoutes.PROFILE} component={ProfileScreen} />
    </Tab.Navigator>
  );
}
