import React from "react";
import { NavigationContainer, DarkTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useColorScheme } from "react-native";

import AppStack from "./AppStack";
import { AuthStack } from "./AuthStack";
import { LightTheme } from "@constantes/theme";

type Props = { isLoggedIn: boolean };

const RootStack = createNativeStackNavigator();

export function Routes({ isLoggedIn }: Props) {
  const scheme = useColorScheme();

  return (
    <NavigationContainer theme={scheme === "dark" ? DarkTheme : LightTheme}>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {isLoggedIn ? (
          <RootStack.Screen
            name="App"
            component={AppStack}
            options={{ animation: "slide_from_right" }}
          />
        ) : (
          <RootStack.Screen
            name="Auth"
            component={AuthStack}
            options={{ animation: "slide_from_left" }}
          />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
