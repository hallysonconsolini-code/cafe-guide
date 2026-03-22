/**
 * Cafe Guide Design Tokens
 *
 * Single source of truth for all visual design decisions.
 * Run `npx tsx design-system/generate-css.ts` after editing
 * to sync changes into app/globals.css.
 */

// ---------------------------------------------------------------------------
// Color tokens
// ---------------------------------------------------------------------------

export interface ColorTokens {
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  popover: string;
  popoverForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  destructive: string;
  border: string;
  input: string;
  ring: string;
  chart1: string;
  chart2: string;
  chart3: string;
  chart4: string;
  chart5: string;
}

export interface SidebarTokens {
  sidebar: string;
  sidebarForeground: string;
  sidebarPrimary: string;
  sidebarPrimaryForeground: string;
  sidebarAccent: string;
  sidebarAccentForeground: string;
  sidebarBorder: string;
  sidebarRing: string;
}

// ---------------------------------------------------------------------------
// Radius tokens
// ---------------------------------------------------------------------------

export interface RadiusTokens {
  radius: string;
}

// ---------------------------------------------------------------------------
// Spacing scale (rem-based, 4px grid)
// ---------------------------------------------------------------------------

export interface SpacingScale {
  0: string;
  0.5: string;
  1: string;
  1.5: string;
  2: string;
  2.5: string;
  3: string;
  3.5: string;
  4: string;
  5: string;
  6: string;
  7: string;
  8: string;
  9: string;
  10: string;
  11: string;
  12: string;
  14: string;
  16: string;
  20: string;
  24: string;
  28: string;
  32: string;
  36: string;
  40: string;
  44: string;
  48: string;
  52: string;
  56: string;
  60: string;
  64: string;
  72: string;
  80: string;
  96: string;
}

// ---------------------------------------------------------------------------
// Typography scale
// ---------------------------------------------------------------------------

export interface TypographyStep {
  fontSize: string;
  lineHeight: string;
  letterSpacing?: string;
  fontWeight?: number;
}

export interface TypographyScale {
  xs: TypographyStep;
  sm: TypographyStep;
  base: TypographyStep;
  lg: TypographyStep;
  xl: TypographyStep;
  "2xl": TypographyStep;
  "3xl": TypographyStep;
  "4xl": TypographyStep;
  "5xl": TypographyStep;
}

// ---------------------------------------------------------------------------
// Composite token type
// ---------------------------------------------------------------------------

export interface DesignTokens {
  colors: ColorTokens;
  sidebar: SidebarTokens;
  radius: RadiusTokens;
  spacing: SpacingScale;
  typography: TypographyScale;
}

// ---------------------------------------------------------------------------
// Token values
// ---------------------------------------------------------------------------

const colors: ColorTokens = {
  // Core
  primary: "#6F4E37",
  primaryForeground: "#F5F0EB",
  background: "#1A1410",
  foreground: "#F5F0EB",
  accent: "#D4A574",
  accentForeground: "#1A1410",

  // Card
  card: "#231C14",
  cardForeground: "#F5F0EB",

  // Popover
  popover: "#231C14",
  popoverForeground: "#F5F0EB",

  // Muted
  muted: "#2A2118",
  mutedForeground: "#A89585",

  // Secondary
  secondary: "#2A2118",
  secondaryForeground: "#D4A574",

  // Destructive
  destructive: "#DC2626",

  // Borders & inputs
  border: "#3D3228",
  input: "#3D3228",
  ring: "#6F4E37",

  // Charts
  chart1: "#6F4E37",
  chart2: "#D4A574",
  chart3: "#A89585",
  chart4: "#3D3228",
  chart5: "#F5F0EB",
};

const sidebar: SidebarTokens = {
  sidebar: "#1A1410",
  sidebarForeground: "#F5F0EB",
  sidebarPrimary: "#6F4E37",
  sidebarPrimaryForeground: "#F5F0EB",
  sidebarAccent: "#2A2118",
  sidebarAccentForeground: "#D4A574",
  sidebarBorder: "#3D3228",
  sidebarRing: "#6F4E37",
};

const radius: RadiusTokens = {
  radius: "0.75rem",
};

const spacing: SpacingScale = {
  0: "0rem",
  0.5: "0.125rem",
  1: "0.25rem",
  1.5: "0.375rem",
  2: "0.5rem",
  2.5: "0.625rem",
  3: "0.75rem",
  3.5: "0.875rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  7: "1.75rem",
  8: "2rem",
  9: "2.25rem",
  10: "2.5rem",
  11: "2.75rem",
  12: "3rem",
  14: "3.5rem",
  16: "4rem",
  20: "5rem",
  24: "6rem",
  28: "7rem",
  32: "8rem",
  36: "9rem",
  40: "10rem",
  44: "11rem",
  48: "12rem",
  52: "13rem",
  56: "14rem",
  60: "15rem",
  64: "16rem",
  72: "18rem",
  80: "20rem",
  96: "24rem",
};

const typography: TypographyScale = {
  xs: { fontSize: "0.75rem", lineHeight: "1rem" },
  sm: { fontSize: "0.875rem", lineHeight: "1.25rem" },
  base: { fontSize: "1rem", lineHeight: "1.5rem" },
  lg: { fontSize: "1.125rem", lineHeight: "1.75rem" },
  xl: { fontSize: "1.25rem", lineHeight: "1.75rem" },
  "2xl": { fontSize: "1.5rem", lineHeight: "2rem", letterSpacing: "-0.01em" },
  "3xl": {
    fontSize: "1.875rem",
    lineHeight: "2.25rem",
    letterSpacing: "-0.02em",
  },
  "4xl": {
    fontSize: "2.25rem",
    lineHeight: "2.5rem",
    letterSpacing: "-0.02em",
    fontWeight: 700,
  },
  "5xl": {
    fontSize: "3rem",
    lineHeight: "1",
    letterSpacing: "-0.02em",
    fontWeight: 700,
  },
};

// ---------------------------------------------------------------------------
// Exported tokens object
// ---------------------------------------------------------------------------

export const tokens: DesignTokens = {
  colors,
  sidebar,
  radius,
  spacing,
  typography,
};

export default tokens;
