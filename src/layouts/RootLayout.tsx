import {
  Sen_400Regular,
  Sen_600SemiBold,
  Sen_700Bold,
} from "@expo-google-fonts/sen";
import { Routes } from "../navigation";
import {
  useFonts,
  OpenSans_400Regular,
  OpenSans_600SemiBold,
  OpenSans_700Bold,
} from "@expo-google-fonts/open-sans";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { View } from "react-native";
import { Inter_400Regular, Inter_500Medium } from "@expo-google-fonts/inter";
import ShoppingCarComponent from "@components/ShoppingCarComponent";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { AuthProvider, useAuth } from "../contexts/AuthContext";
import { CartProvider } from "../contexts/CartContext";
import { PaymentProvider } from "../contexts/PaymentContext";
import { OrderProvider } from "../contexts/OrderContext";

// Mantém splash até fontes carregarem
SplashScreen.preventAutoHideAsync();

function AppContent() {
  const { isLoggedIn } = useAuth();
  const [loaded, error] = useFonts({
    OpenSans_400Regular,
    OpenSans_600SemiBold,
    OpenSans_700Bold,
    Sen_400Regular,
    Sen_600SemiBold,
    Sen_700Bold,
    Inter_400Regular,
    Inter_500Medium,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Routes isLoggedIn={isLoggedIn} />
      {/* <ShoppingCarComponent /> */}
    </GestureHandlerRootView>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <CartProvider>
        <PaymentProvider>
          <OrderProvider>
            <AppContent />
          </OrderProvider>
        </PaymentProvider>
      </CartProvider>
    </AuthProvider>
  );
}
