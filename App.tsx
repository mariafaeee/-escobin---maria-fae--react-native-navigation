import React from "react";
import { NavigationContainer, DefaultTheme, DarkTheme } from "@react-navigation/native";
import { View, Text } from "react-native";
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

  const toastConfig = {
    checkoutSuccess: () => (
      <View
        style={{
          backgroundColor: colors.card,
          borderRadius: 16,
          paddingVertical: 18,
          paddingHorizontal: 22,
          alignItems: "center",
          borderWidth: 1,
          borderColor: colors.border,
          minWidth: 220,
        }}
      >
        <View
          style={{
            width: 64,
            height: 64,
            borderRadius: 32,
            borderWidth: 3,
            borderColor: "#2E9B4B",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 10,
          }}
        >
          <Text style={{ color: "#2E9B4B", fontSize: 28, fontWeight: "900" }}>✓</Text>
        </View>
        <Text style={{ color: colors.text, fontSize: 16, fontWeight: "900" }}>
          Thank Your Purchase
        </Text>
      </View>
    ),
  };

  return (
    <NavigationContainer theme={navTheme}>
      <AppNavigator />
      <Toast config={toastConfig} position="bottom" />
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
