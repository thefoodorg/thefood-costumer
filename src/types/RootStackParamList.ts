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
  [AppRoutes.VENDOR_DETAIL]: { id: string };
  [AppRoutes.FOOD_COMPLEMENT]: { data: Product };
  [AppRoutes.CART]: undefined;
  [AppRoutes.CHECKOUT]: undefined;
  [AppRoutes.ADDRESS_SELECT]: undefined;
  [AppRoutes.ADDRESS_CREATE]: undefined;
  [AppRoutes.PAYMENT_SELECT]: undefined;
  [AppRoutes.ADD_CARD]: undefined;
  [AppRoutes.FINDER]: undefined;
  [AuthRoutes.REGISTER]: undefined;
  [AuthRoutes.LOGIN]: undefined;
  [AuthRoutes.PRELOAD]: undefined;
  [AuthRoutes.VERIFY_EMAIL]: undefined;
  SalesDashboard: undefined;
  SalesList: undefined;
  SaleDetail: { orderId: string };
};

export type Navigation = StackNavigationProp<RootStackParamList>;
