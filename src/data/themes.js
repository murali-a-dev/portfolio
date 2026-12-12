/**
 * themes.js
 * ─────────────────────────────────────────────
 * Central registry for portfolio Themes.
 *
 * Each theme is color-graded for WCAG-friendly contrast,
 * balanced surface depth, and cohesive radial/gradient accents.
 * RGB channels for alpha/glass effects are derived automatically
 * by ThemeContext.
 */

export const THEMES = [
  {
    id: "midnight-violet",
    name: "Midnight Violet",
    description: "Deep cosmic indigo with electric violet accents",
    colors: {
      bg: "#0f072a",
      bgSecondary: "#160b3b",
      surface: "#1a0f3c",
      primary: "#7c3aed",
      primaryDark: "#4c1d95",
      primaryLight: "#a78bfa",
      primaryLightest: "#ede9fe",
      text: "#ffffff",
      textMuted: "#c4b5fd",
    },
  },
  {
    id: "forest-gold",
    name: "Forest Gold",
    description: "Forest green primary, sand beige & sunlit gold accent",
    colors: {
      bg: "#0e2216",
      bgSecondary: "#1b4328",
      surface: "#14301e",
      primary: "#1b6e2c",
      primaryDark: "#12471d",
      primaryLight: "#fbbf24",
      primaryLightest: "#f5ebd6",
      text: "#f5ebd6",
      textMuted: "#d4c3a3",
    },
  },
  {
    id: "royal-crimson",
    name: "Royal Crimson",
    description: "Obsidian charcoal, deep plum & ruby crimson",
    colors: {
      bg: "#171717",
      bgSecondary: "#39095A",
      surface: "#21152b",
      primary: "#c92a2a",
      primaryDark: "#8a1514",
      primaryLight: "#f06565",
      primaryLightest: "#fde8e8",
      text: "#f5f5f5",
      textMuted: "#d4c5e2",
    },
  },
  {
    id: "roasted-amber",
    name: "Roasted Amber",
    description: "Dark espresso, burnt amber & warm sand gold",
    colors: {
      bg: "#231911",
      bgSecondary: "#5B4632",
      surface: "#33251a",
      primary: "#a85d17",
      primaryDark: "#78400d",
      primaryLight: "#F4D9A0",
      primaryLightest: "#fff4db",
      text: "#faf0dc",
      textMuted: "#e2c799",
    },
  },
  {
    id: "neon-synth",
    name: "Neon Synth",
    description: "Pure OLED black, electric cyan & synth magenta",
    colors: {
      bg: "#000000",
      bgSecondary: "#071f33",
      surface: "#0d111a",
      primary: "#0074cc",
      primaryDark: "#004f8c",
      primaryLight: "#ff3ea5",
      primaryLightest: "#e0f4ff",
      text: "#ffffff",
      textMuted: "#b3e2ff",
    },
  },
  {
    id: "imperial-plum",
    name: "Imperial Plum",
    description: "Deep imperial plum, sovereign gold & silver mist",
    colors: {
      bg: "#1e071b",
      bgSecondary: "#3A0F34",
      surface: "#2c0b27",
      primary: "#8b267d",
      primaryDark: "#4e1246",
      primaryLight: "#EAAA00",
      primaryLightest: "#fff3c4",
      text: "#DDE3E8",
      textMuted: "#c8d0d8",
    },
  },
  {
    id: "mocha-lavender",
    name: "Mocha Lavender",
    description: "Rich roasted coffee, platinum & soft lavender",
    colors: {
      bg: "#211710",
      bgSecondary: "#453021",
      surface: "#2e2017",
      primary: "#7c583e",
      primaryDark: "#4a3323",
      primaryLight: "#cbb8eb",
      primaryLightest: "#f5f3f9",
      text: "#E5E4E2",
      textMuted: "#d4cad8",
    },
  },
];

export const DEFAULT_THEME_ID = "midnight-violet";
