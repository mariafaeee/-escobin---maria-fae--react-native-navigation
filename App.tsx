import React from "react";
import { NavigationContainer, DefaultTheme, DarkTheme } from "@react-navigation/native";
import Toast from "react-native-toast-message";
import { CartProvider } from "./src/context/CartContext";
import { ThemeProvider, useTheme } from "./src/context/ThemeContext";
import AppNavigator from "./src/navigation/AppNavigator";

function NavWithTheme() {
  const { mode, colors } = useTheme();

  const base = mode === "dark" ? DarkTheme : DefaultTheme;

  const navTheme = {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.pink,
      background: colors.background,
      card: colors.card,
      text: colors.text,
      border: colors.border,
      notification: colors.pink,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <AppNavigator />
      <Toast />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <NavWithTheme />
      </CartProvider>
    </ThemeProvider>
  );
}
