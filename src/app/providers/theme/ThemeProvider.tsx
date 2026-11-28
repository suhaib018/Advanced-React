import {
  LOCAL_STORAGE_THEME_KEY,
  Theme,
  ThemeContext,
  type ThemeType,
} from "@/shared/config";

import { useEffect, useMemo, useState, type ReactNode } from "react";

interface ThemeProviderProps {
  children: ReactNode;
}

const getInitialTheme = (): ThemeType => {
  try {
    const storedTheme = localStorage.getItem(LOCAL_STORAGE_THEME_KEY);

    if (storedTheme === Theme.PINK || storedTheme === Theme.BLUE) {
      return storedTheme;
    }
  } catch {
    // Storage may be unavailable.
  }

  return Theme.PINK;
};

const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [theme, setTheme] = useState<ThemeType>(getInitialTheme);

  useEffect(() => {
    document.body.classList.remove(...Object.values(Theme));
    document.body.classList.add(theme);

    try {
      localStorage.setItem(LOCAL_STORAGE_THEME_KEY, theme);
    } catch {
      // The theme remains available for the current session.
    }
  }, [theme]);

  const contextValue = useMemo(() => ({ theme, setTheme }), [theme]);

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
