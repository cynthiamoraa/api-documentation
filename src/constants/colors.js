// src/constants/colors.js
// Single source of truth for all design tokens.
// Import this wherever you need raw hex values (e.g. inline SVG, canvas).
// For Tailwind classes, use the config in tailwind.config.js instead.

export const C = {
  // Backgrounds
  bg: "#111114",
  bgPanel: "#18181d",
  bgCard: "#1e1e25",
  bgDeep: "#0c0c0f",

  // Borders — use `border` for card outlines, `borderSubtle` for inner rules
  border: "#252530",
  borderSubtle: "#1c1c26",

  // Accent (indigo)
  accent: "#6366f1",
  accentDim: "rgba(99,102,241,0.30)",
  accentGlow: "rgba(99,102,241,0.10)",

  // Text
  textPrimary: "#eeeef8",
  textSecondary: "#9898b8",
  textMuted: "#55556a",

  // Semantic status colours
  green: "#34d399",
  greenDim: "rgba(52,211,153,0.12)",
  amber: "#fbbf24",
  amberDim: "rgba(251,191,36,0.12)",
  red: "#f87171",
  redDim: "rgba(248,113,113,0.12)",
  pink: "#f472b6",
  blue: "#60a5fa",
};

// Category dot colours (used in sidebar)
export const CATEGORY_COLORS = {
  all: "#6366f1",
  uptime: "#34d399",
  connect: "#34d399",
  email: "#818cf8",
  domains: "#fbbf24",
  linkedin: "#60a5fa",
  enrichment: "#f472b6",
  leads: "#fb923c",
  dns: "#a78bfa",
};
