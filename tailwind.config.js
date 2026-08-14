/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#0C1113",
        surface: "#12181B",
        surface2: "#171F22",
        line: "#232E31",
        ink: "#E9EEEF",
        muted: "#8C9BA0",
        faint: "#5B6A6F",
        signal: "#3ED98B",
        signalDim: "#183226",
        alert: "#F0A63C",
        alertDim: "#2E2416",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        grid: "linear-gradient(to right, #1A2226 1px, transparent 1px), linear-gradient(to bottom, #1A2226 1px, transparent 1px)",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.25 },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        rise: {
          "0%": { opacity: 0, transform: "translateY(14px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        blink: "blink 2.2s ease-in-out infinite",
        scan: "scan 6s linear infinite",
        rise: "rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
    },
  },
  plugins: [],
};
