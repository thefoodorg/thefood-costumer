import { ExtendedTheme, Theme } from "@react-navigation/native";
import { lightColors, darkColors } from "./colors";

const LightTheme: ExtendedTheme = {
  dark: false,
  colors: {
    primary: lightColors.primary,
    secondary: lightColors.secondary,
    background: lightColors.background,
    card: lightColors.card,
    text: lightColors.text,
    border: lightColors.border,
    notification: "#EF4444",
  },
  fonts: {
    regular: {
      fontFamily: "",
      fontWeight: "bold",
    },
    medium: {
      fontFamily: "",
      fontWeight: "bold",
    },
    bold: {
      fontFamily: "",
      fontWeight: "bold",
    },
    heavy: {
      fontFamily: "",
      fontWeight: "bold",
    },
  },
};

const DarkTheme: ExtendedTheme = {
  dark: true,
  colors: {
    secondary: lightColors.secondary,
    primary: darkColors.primary,
    background: darkColors.background,
    card: darkColors.card,
    text: darkColors.text,
    border: darkColors.border,
    notification: "#F87171",
  },
  fonts: {
    regular: {
      fontFamily: "",
      fontWeight: "bold",
    },
    medium: {
      fontFamily: "",
      fontWeight: "bold",
    },
    bold: {
      fontFamily: "",
      fontWeight: "bold",
    },
    heavy: {
      fontFamily: "",
      fontWeight: "bold",
    },
  },
};

export { LightTheme, DarkTheme };
