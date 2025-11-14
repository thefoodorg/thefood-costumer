import React from "react";
import { View, Text, TouchableOpacity, Image, Platform } from "react-native";
import { useTheme } from "@react-navigation/native";

import { TabRoutes } from "../constants/routes";
import IndicatorBox from "./IndicatorBox";

type DeliveryTabBarProps = {
  state: any;
  descriptors: any;
  navigation: any;
};

const tranlatePT: { [key: string]: string } = {
  Home: "Início",
  Profile: "Perfil",
  listOrder: "Pedidos",
  Favorite: "Favoritos",
  Cart: "Carrinho",
};

const Icon = ({ name, isFocused }: { name: string; isFocused: boolean }) => {
  const { colors } = useTheme();

  switch (name) {
    case TabRoutes.HOME:
      return (
        <Image
          style={{ tintColor: isFocused ? colors.primary : colors.text }}
          source={require("@assets/icon/home.png")}
          className="w-[24px] h-[24px]"
        />
      );
    case TabRoutes.PROFILE:
      return (
        <Image
          style={{ tintColor: isFocused ? colors.primary : colors.text }}
          source={require("@assets/icon/user.png")}
          className="w-[24px] h-[24px]"
        />
      );
    case TabRoutes.LIST_ORDER:
      return (
        <Image
          style={{ tintColor: isFocused ? colors.primary : colors.text }}
          source={require("@assets/icon/order-3.png")}
          className="w-[24px] h-[24px]"
        />
      );
    case TabRoutes.CART:
      return (
        <Image
          style={{ tintColor: isFocused ? colors.primary : colors.text }}
          source={require("@assets/icon/shopping-car-2.png")}
          className="w-[24px] h-[24px]"
        />
      );

    default:
      return (
        <Image
          style={{ tintColor: isFocused ? colors.primary : colors.text }}
          source={require("@assets/icon/heart-outline.png")}
          className="w-[24px] h-[24px]"
        />
      );
  }
};

export default function DeliveryTabBar({
  state,
  descriptors,
  navigation,
}: DeliveryTabBarProps) {
  const { colors } = useTheme();

  return (
    <View
      style={{
        flexDirection: "row",
        backgroundColor: colors.background,
        paddingBottom: Platform.select({ ios: 34, android: 48 }),
        height: Platform.select({ ios: 84, android: 84 }),
        paddingTop: 11,
        borderTopColor: colors.border,
        borderTopWidth: 0.5,
      }}
    >
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: "tabLongPress",
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarButtonTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={{ flex: 1, alignItems: "center", position: "relative" }}
          >
            <Icon name={route.name} isFocused={isFocused} />
            {label == "Cart" ? <IndicatorBox /> : null}
            <Text
              style={{
                color: isFocused ? colors.primary : "#32343E",
                fontSize: 10,
              }}
            >
              {tranlatePT[label]}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
