import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        surface2: "var(--surface-2)",
        borderGlass: "var(--border)",
        borderStrong: "var(--border-strong)",
        textMain: "var(--text)",
        muted: "var(--muted)",
        muted2: "var(--muted-2)",
        accent: "var(--accent)",
        accent2: "var(--accent-2)",
        danger: "var(--danger)"
      },
      boxShadow: {
        glass: "0 10px 30px rgba(0,0,0,.45)",
        ringGlow: "0 0 0 1px rgba(168,85,247,.5), 0 0 40px rgba(168,85,247,.22)"
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-plus-jakarta)", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
