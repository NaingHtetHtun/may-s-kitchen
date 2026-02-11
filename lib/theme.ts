
export const strawberryTheme = {
  colors: {
    primary: {
      DEFAULT: "#E33834", // Signature Strawberry Red
      hover: "#C62828",
      foreground: "#ffffff",
    },
    secondary: {
      light: "#E0E0E0", // Supporting Neutral Light
      dark: "#333333",  // Supporting Neutral Dark
      foreground: "#E33834",
    },
    background: {
      light: "#FAFAFA", // Off-White
      dark: "#121212",  // Deep Grey
    },
    accent: {
      sky: "#00B4D8",   // Pop Accent Light
      amber: "#FFB800", // Pop Accent Dark
    }
  },
  borderRadius: {
    lg: "2rem",
    md: "1.25rem",
    sm: "0.75rem",
  },
} as const;

export type Theme = typeof strawberryTheme;
