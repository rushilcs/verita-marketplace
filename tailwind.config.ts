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
        background: "var(--background)",
        surface: "var(--surface)",
        "surface-muted": "var(--surface-muted)",
        "border-subtle": "var(--border-subtle)",
        "border-strong": "var(--border-strong)",
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "text-muted": "var(--text-muted)",
        "icon-muted": "var(--icon-muted)",
        accent: "var(--accent)",
        success: "var(--success)",
        warning: "var(--warning)",
        danger: "var(--danger)"
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,24,40,0.06)",
        hover: "0 4px 12px rgba(16,24,40,0.08)",
        popover: "0 12px 24px rgba(16,24,40,0.16)"
      },
      borderRadius: {
        lg: "16px",
        md: "12px",
        sm: "10px"
      }
    }
  },
  plugins: []
};

export default config;
