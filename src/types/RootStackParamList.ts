import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AppRoutes, AuthRoutes, TabRoutes } from "@constantes/routes";
import { StackNavigationProp } from "@react-navigation/stack";
import { Product } from "@models/product.model";

export type RootStackParamList = {
  [AppRoutes.BOTTOM_TABS]: {
    screen: TabRoutes;
  };
  [TabRoutes.LIST_ORDER]: undefined;
  [AppRoutes.PAYMENT_METHOD]: undefined;
  // [AppRoutes.ONBOARDING]: undefined;
  [AppRoutes.RESTAURANT_DETAIL]: { id: string };
  [AppRoutes.FOOD_COMPLEMENT]: { data: Product };
  [TabRoutes.CART]: undefined;
  [AppRoutes.FINDER]: undefined;
  [AuthRoutes.REGISTER]: undefined;
  [AuthRoutes.LOGIN]: undefined;
  [AuthRoutes.PRELOAD]: undefined;
  [AuthRoutes.VERIFY_EMAIL]: undefined;
};

export type Navigation = StackNavigationProp<RootStackParamList>;
