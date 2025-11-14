import { Theme } from "@react-navigation/native";

declare module "@react-navigation/native" {
  export type ExtendedTheme = {
    dark: boolean;
    colors: Theme["colors"] & {
      secondary: string;
    };
    fonts: {
      regular: {
        fontFamily: string;
        fontWeight:
          | "normal"
          | "bold"
          | "100"
          | "200"
          | "300"
          | "400"
          | "500"
          | "600"
          | "700"
          | "800"
          | "900";
      };
      medium: {
        fontFamily: string;
        fontWeight:
          | "normal"
          | "bold"
          | "100"
          | "200"
          | "300"
          | "400"
          | "500"
          | "600"
          | "700"
          | "800"
          | "900";
      };
      bold: {
        fontFamily: string;
        fontWeight:
          | "normal"
          | "bold"
          | "100"
          | "200"
          | "300"
          | "400"
          | "500"
          | "600"
          | "700"
          | "800"
          | "900";
      };
      heavy: {
        fontFamily: string;
        fontWeight:
          | "normal"
          | "bold"
          | "100"
          | "200"
          | "300"
          | "400"
          | "500"
          | "600"
          | "700"
          | "800"
          | "900";
      };
    };
  };

  export function useTheme(): ExtendedTheme;
}
