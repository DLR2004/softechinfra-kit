// Softechinfra Tailwind preset v1.0 (6 Oct 2026). Generated from one table; don't edit by hand.
// Use: module.exports = { presets: [require('./tailwind.preset.js')], content: [...] }
const evergreen = {"50": "#EEF8F2", "100": "#E3F2EA", "200": "#C3E6D3", "300": "#8FDDB5", "400": "#3FA77A", "500": "#0F7B55", "700": "#0B6646", "800": "#0A4F37", "900": "#083B29", "950": "#052619"}
const warm = {"50": "#FAF9F6", "100": "#F3F1EC", "200": "#E6E3DC", "300": "#D3CFC6", "400": "#A3A5AB", "500": "#6A6D74", "600": "#4A4D55", "700": "#34363C", "800": "#1F2025", "900": "#121317", "950": "#0B0C0E"}
module.exports = {
  theme: {
    extend: {
      colors: {
        evergreen, warm,
        primary: { DEFAULT: '#0F7B55', hover: '#0B6646', deep: '#0A4F37', soft: '#E3F2EA' },
        mint: '#8FDDB5', ink: '#121317', body: '#4A4D55', muted: '#6A6D74',
        cream: '#F6F5F1', sand: '#EFEDE8', line: { DEFAULT: '#E6E3DC', strong: '#CFCAC0' }, frame: '#ECE9E3',
        success: '#0F7B55', warning: '#B7791F', error: '#C2412D',
      },
      fontFamily: { sans: ["Host Grotesk", "Inter", "system-ui", "sans-serif"], display: ["Host Grotesk", "Inter", "system-ui", "sans-serif"], mono: ["JetBrains Mono", "ui-monospace", "monospace"] },
      borderRadius: {"xs": "6px", "icon-tile": "10px", "input": "16px", "tile": "18px", "panel": "20px", "media": "22px", "menu": "24px", "card": "28px", "band": "44px", "pill": "9999px"},
      boxShadow: {"badge": "0 6px 18px -10px rgba(18,20,23,0.35)", "card-hover": "0 14px 28px -22px rgba(18,19,23,0.32)", "menu": "0 24px 48px -28px rgba(18,19,23,0.22)"},
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)', spring: 'cubic-bezier(0.2, 1.25, 0.35, 1)', turn: 'cubic-bezier(0.65, 0, 0.35, 1)' },
      maxWidth: { container: '1200px' },
    },
  },
}
