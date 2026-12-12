import { createContext, useContext, useEffect, useState } from "react";
import { THEMES, DEFAULT_THEME_ID } from "../data/themes";

const STORAGE_THEME_KEY = "portfolio-theme-id";

const ThemeContext = createContext(null);

/** Convert a 3- or 6-digit hex color into "r, g, b" for rgba(var(...), alpha). */
function hexToRgbChannels(hex) {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return "124, 58, 237";
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `${r}, ${g}, ${b}`;
}

function applyThemeToDocument(theme) {
  const root = document.documentElement;
  const { colors } = theme;

  root.dataset.theme = theme.id;

  // Color tokens
  root.style.setProperty("--color-bg", colors.bg);
  root.style.setProperty("--color-bg-secondary", colors.bgSecondary);
  root.style.setProperty("--color-surface", colors.surface);
  root.style.setProperty("--color-primary", colors.primary);
  root.style.setProperty("--color-primary-dark", colors.primaryDark);
  root.style.setProperty("--color-primary-light", colors.primaryLight);
  root.style.setProperty("--color-primary-lightest", colors.primaryLightest);
  root.style.setProperty("--color-text", colors.text);
  root.style.setProperty("--color-text-muted", colors.textMuted);

  // RGB channel tokens for dynamic opacity/glass/glow
  root.style.setProperty("--color-bg-rgb", hexToRgbChannels(colors.bg));
  root.style.setProperty("--color-surface-rgb", hexToRgbChannels(colors.surface));
  root.style.setProperty("--color-primary-rgb", hexToRgbChannels(colors.primary));
  root.style.setProperty("--color-primary-dark-rgb", hexToRgbChannels(colors.primaryDark));
  root.style.setProperty("--color-primary-light-rgb", hexToRgbChannels(colors.primaryLight));
  root.style.setProperty("--color-text-rgb", hexToRgbChannels(colors.text));
}

export function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      return THEMES.some((t) => t.id === saved) ? saved : DEFAULT_THEME_ID;
    } catch {
      return DEFAULT_THEME_ID;
    }
  });

  const currentTheme = THEMES.find((t) => t.id === themeId) || THEMES[0];

  useEffect(() => {
    applyThemeToDocument(currentTheme);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, currentTheme.id);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [currentTheme]);

  const resetToDefault = () => {
    setThemeId(DEFAULT_THEME_ID);
  };

  return (
    <ThemeContext.Provider
      value={{
        themes: THEMES,
        themeId: currentTheme.id,
        currentTheme,
        setThemeId,
        resetToDefault,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
