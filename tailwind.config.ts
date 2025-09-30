import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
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
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          glow: "hsl(var(--primary-glow))",
          light: "hsl(var(--primary-light))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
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
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        // Enchanting Ocean Colors
        ocean: {
          50: "hsl(195 70% 95%)",
          100: "hsl(195 70% 85%)",
          200: "hsl(195 75% 75%)",
          300: "hsl(195 80% 65%)",
          400: "hsl(195 85% 45%)",
          500: "hsl(195 85% 25%)",
          600: "hsl(200 85% 20%)",
          700: "hsl(210 90% 15%)",
          800: "hsl(220 95% 12%)",
          900: "hsl(230 95% 8%)",
        },
        teal: {
          50: "hsl(175 50% 95%)",
          100: "hsl(175 55% 85%)",
          200: "hsl(175 60% 75%)",
          300: "hsl(175 65% 65%)",
          400: "hsl(175 70% 50%)",
          500: "hsl(175 75% 40%)",
          600: "hsl(180 80% 30%)",
        },
        aquamarine: {
          50: "hsl(180 60% 95%)",
          100: "hsl(180 65% 85%)",
          200: "hsl(180 70% 75%)",
          300: "hsl(185 70% 65%)",
          400: "hsl(190 75% 55%)",
          500: "hsl(195 80% 45%)",
        },
        coral: {
          50: "hsl(20 70% 95%)",
          100: "hsl(20 75% 85%)",
          200: "hsl(20 75% 75%)",
          300: "hsl(20 75% 68%)",
          400: "hsl(25 70% 65%)",
          500: "hsl(30 70% 62%)",
          600: "hsl(35 70% 58%)",
        },
        sandy: {
          50: "hsl(45 40% 95%)",
          100: "hsl(45 45% 88%)",
          200: "hsl(45 50% 82%)",
          300: "hsl(50 45% 78%)",
          400: "hsl(50 40% 72%)",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Outfit", "Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
