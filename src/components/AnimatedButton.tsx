import React from "react";
import { MotiPressable } from "moti/interactions";
import { ViewStyle } from "react-native";

type AnimatedButtonProps = {
  children: React.ReactNode;
  isDisable?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
};

export default function AnimatedButton({
  children,
  isDisable = false,
  onPress,
  style,
}: AnimatedButtonProps) {
  return (
    <MotiPressable
      animate={({ pressed }) => {
        "worklet";
        if (isDisable) {
          // botão desabilitado: sem animação
          return { scale: 1, opacity: 0.5 };
        }
        // botão habilitado: animação de pressed
        return { scale: pressed ? 0.95 : 1, opacity: 1 };
      }}
      transition={{
        type: "timing",
        duration: 150,
      }}
      onPress={() => {
        if (!isDisable && onPress) {
          onPress();
        }
      }}
      style={style}
    >
      {children}
    </MotiPressable>
  );
}
