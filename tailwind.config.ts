import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#00587A", // Deep Blue
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#00587A", // Deep Blue (was Sand Beige)
          foreground: "#FFFFFF",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "#2E8B57", // Seaweed Green
          foreground: "#FFFFFF",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Custom ocean-inspired colors
        ocean: {
          deep: "#00587A",
          coral: "#FF7F50",
          sand: "#00587A", // Now Deep Blue (was Sand Beige)
          seaweed: "#2E8B57",
          foam: "#F0F8FF",
          wave: "#4682B4",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        wave: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        ripple: {
          "0%": { transform: "scale(0)", opacity: "1" },
          "100%": { transform: "scale(4)", opacity: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        wave: "wave 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        ripple: "ripple 0.6s linear",
      },
      backgroundImage: {
        "ocean-gradient": "linear-gradient(135deg, #00587A 0%, #4682B4 50%, #87CEEB 100%)",
        "coral-gradient": "linear-gradient(135deg, #FF7F50 0%, #FFA07A 100%)",
        "seaweed-gradient": "linear-gradient(135deg, #2E8B57 0%, #3CB371 100%)",
        "wave-pattern":
          'url(\'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" fill="%23F0F8FF"><path d="M0,50 Q250,0 500,50 T1000,50 V100 H0 Z"/></svg>\')',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
