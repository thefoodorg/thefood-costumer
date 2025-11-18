import { AuthRoutes } from "@constantes/routes";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "@screens/Login/Login";
import OnboardingScreen from "@screens/Onboarding/Onboarding";
import PreloadScreen from "@screens/PreloadScreen/PreloadScreen";
import RegisterScreen from "@screens/Register/Register";
import RegisterAddressScreen from "@screens/RegisterAddress/RegisterAddress";
import VerifyEmail from "@screens/VerifyEmail/VerifyEmail";
import { NotificationPermission } from "@screens/NotificationPermission";
import React from "react";

const Stack = createNativeStackNavigator();

export function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName={AuthRoutes.ONBOARDING}
    >
      <Stack.Screen name={AuthRoutes.ONBOARDING} component={OnboardingScreen} />
      <Stack.Screen name={AuthRoutes.LOGIN} component={LoginScreen} />
      <Stack.Screen name={AuthRoutes.REGISTER} component={RegisterScreen} />
      <Stack.Screen name={AuthRoutes.REGISTER_ADDRESS} component={RegisterAddressScreen} />
      <Stack.Screen name={AuthRoutes.PRELOAD} component={PreloadScreen} />
      <Stack.Screen name={AuthRoutes.VERIFY_EMAIL} component={VerifyEmail} />
      <Stack.Screen name={AuthRoutes.NOTIFICATION_PERMISSION} component={NotificationPermission} />
    </Stack.Navigator>
  );
}
