import React, { createContext, useContext, useMemo, useState } from "react";
import { darkColors, lightColors, AppColors } from "../theme/colors";

type ThemeMode = "light" | "dark";

type ThemeContextValue = {
  mode: ThemeMode;
  colors: AppColors;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);
// 5th: Theme Context from line 14 - 25
export const ThemeProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [mode, setMode] = useState<ThemeMode>("light");

  const toggleTheme = () => setMode((m) => (m === "light" ? "dark" : "light"));

  const value = useMemo<ThemeContextValue>(() => {
    const colors = mode === "light" ? lightColors : darkColors;
    return { mode, colors, toggleTheme };
  }, [mode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
};
