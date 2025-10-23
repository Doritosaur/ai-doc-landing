import { create } from "zustand";

export type Theme = "dark" | "light" | "system";

type ThemeState = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const storageKey = "landing-app-theme";

export const useThemeStore = create<ThemeState>((set) => ({
  theme: (localStorage.getItem(storageKey) as Theme) || "dark",
  setTheme: (theme) => {
    localStorage.setItem(storageKey, theme);
    set(() => ({ theme }));
  },
}));