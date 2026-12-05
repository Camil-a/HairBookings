// themes/themeProvider.tsx
//│     → fournit le thème à l'application


import React, {
  createContext,
  ReactNode,
  useMemo,
  useState,
} from 'react';

import {
  themeColors,
  ThemeMode,
} from './themeColors';
import { useColorScheme } from 'react-native';

type ThemeContextType = {
  colors: (typeof themeColors)[ThemeMode];
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
};

export const ThemeContext =
  createContext<ThemeContextType | undefined>(undefined);

type ThemeProviderProps = {
  children: ReactNode;
};

export function ThemeProvider({
  children,
}: ThemeProviderProps) {
  const systemScheme = useColorScheme();

  const [theme, setTheme] = useState<ThemeMode>(
    systemScheme === 'dark' ? 'dark' : 'light'
  );

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === 'light' ? 'dark' : 'light'
    );
  };

  const value = useMemo(
    () => ({
      colors: themeColors[theme],
      theme,
      setTheme,
      toggleTheme,
    }),
    [theme]
  );

  return React.createElement(
    ThemeContext.Provider,
    { value },
    children
  );
}