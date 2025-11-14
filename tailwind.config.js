/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      extend: {
        fontFamily: {
          openSans: {
            regular: "OpenSans_400Regular",
            semiBold: "OpenSans_600SemiBold",
            bold: "OpenSans_700Bold",
          },
          sen: {
            regular: "Sen_400Regular",
            semiBold: "Sen_600SemiBold",
            bold: "Sen_700Bold",
          },
          inter: {
            regular: "Inter_400Regular",
            medium: "Inter_500Medium",
            semiBold: "Inter_600SemiBold",
            bold: "Inter_700Bold",
          },
        },
      },
    },
  },
  plugins: [],
};
