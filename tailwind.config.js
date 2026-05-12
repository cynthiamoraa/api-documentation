/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Sora", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "Consolas", "monospace"],
      },
      colors: {
        "nxs-bg": "#1a1a1e",
        "nxs-panel": "#222228",
        "nxs-card": "#28282f",
        "nxs-deep": "#0f0f12",
        "nxs-border": "#2a2a35",
        "nxs-border-dark": "#020203",
        "nxs-accent": "#6366f1",
        "nxs-text": "#f0f0f8",
        "nxs-secondary": "#9898b8",
        "nxs-muted": "#5a5a7a",
        "nxs-green": "#34d399",
        "nxs-amber": "#fbbf24",
        "nxs-red": "#f87171",
        "nxs-indigo": "#818cf8",
        "nxs-pink": "#f472b6",
        "nxs-blue": "#60a5fa",
        "nxs-orange": "#fb923c",
        "nxs-violet": "#a78bfa",
      },
    },
  },
  plugins: [],
};
