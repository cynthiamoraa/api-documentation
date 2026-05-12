/**
 * Design tokens — kept in JS so they can be imported by both
 * Tailwind config and component inline-style fallbacks.
 * Prefer Tailwind classes; use these only for values that
 * can't be expressed as static classes (e.g. rgba in box-shadow).
 */
export const tokens = {
  bg: "#111114",
  bgPanel: "#18181d",
  bgCard: "#1e1e25",
  bgDeep: "#0c0c0f",

  border: "#1a1a24",
  borderSubtle: "#252530",
  borderStrong: "#2e2e3e",

  accent: "#6366f1",
  accentDim: "rgba(99,102,241,0.28)",
  accentGlow: "rgba(99,102,241,0.10)",
  accentHover: "rgba(99,102,241,0.18)",

  textPrimary: "#eeeef8",
  textSecondary: "#9898b8",
  textMuted: "#55556a",

  green: "#34d399",
  greenDim: "rgba(52,211,153,0.12)",

  amber: "#fbbf24",
  amberDim: "rgba(251,191,36,0.12)",

  red: "#f87171",
  redDim: "rgba(248,113,113,0.12)",

  pink: "#f472b6",
  indigoSoft: "#818cf8",
};

/** Method badge colour map */
export const methodColors = {
  GET: { bg: "rgba(52,211,153,0.12)", text: "#34d399" },
  POST: { bg: "rgba(99,102,241,0.15)", text: "#818cf8" },
  PUT: { bg: "rgba(251,191,36,0.12)", text: "#fbbf24" },
  PATCH: { bg: "rgba(251,191,36,0.10)", text: "#fbbf24" },
  DELETE: { bg: "rgba(248,113,113,0.12)", text: "#f87171" },
};
