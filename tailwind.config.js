/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
	],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ['Victor Mono', 'ui-monospace', 'monospace'],
        mono: ['Victor Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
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
        // Neo-brutalist system-map palette — flat fills, no gradients/glow.
        void: {
          DEFAULT: "#0E0E10",
          deep: "#08080A",
          raised: "#1C1C1F",
          line: "#F5F1E8",
        },
        // Primary/chrome: lime. Secondary accents: cyan, hot pink.
        signal: {
          lime: "#CCFF00",
          cyan: "#00F0FF",
          pink: "#FF2E9B",
        },
        ink: {
          DEFAULT: "#F5F1E8",
          muted: "#B5AFA6",
          faint: "#77726B",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "var(--radius)",
        sm: "var(--radius)",
      },
      boxShadow: {
        brutal: "6px 6px 0 0 #F5F1E8",
        "brutal-sm": "4px 4px 0 0 #F5F1E8",
        "brutal-lg": "8px 8px 0 0 #F5F1E8",
        "brutal-lime": "6px 6px 0 0 #CCFF00",
        "brutal-press": "2px 2px 0 0 #F5F1E8",
        "brutal-none": "0 0 0 0 #F5F1E8",
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
        "fade-in": {
          from: { opacity: 0, transform: "translateY(20px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        "slide-in": {
          from: { transform: "translateX(-100%)" },
          to: { transform: "translateX(0)" },
        },
        "blink": {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.15 },
        },
        "scan": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.6s ease-out",
        "slide-in": "slide-in 0.6s ease-out",
        "blink": "blink 1.6s step-start infinite",
        "scan": "scan 3s linear infinite",
      },
    },
  },
  plugins: [],
}
