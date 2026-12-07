"use client";

import { createContext, useContext, useEffect, useMemo } from "react";
import { setPreference, usePreference } from "@/lib/preferences";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const theme = usePreference("theme");

  // CSS variables in tokens.css switch on <html data-theme="dark">.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () => setPreference("theme", theme === "dark" ? "light" : "dark"),
    }),
    [theme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
