import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";
import scrollbar from "tailwind-scrollbar-hide";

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
          luxury: {
            silver: "hsl(var(--luxury-silver))",
            chrome: "hsl(var(--luxury-chrome))",
            black: "hsl(var(--luxury-black))",
            "deep-black": "hsl(var(--luxury-deep-black))",
            charcoal: "hsl(var(--luxury-charcoal))",
            graphite: "hsl(var(--luxury-graphite))",
          },
          glass: {
            white: "hsl(var(--glass-white))",
            border: "hsl(var(--glass-border))",
          },
          glow: {
            soft: "hsl(var(--glow-soft))",
            accent: "hsl(var(--glow-accent))",
            inner: "hsl(var(--glow-inner))",
          },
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
          "fade-in-up": {
            "0%": {
              opacity: "0",
              transform: "translateY(30px)",
            },
            "100%": {
              opacity: "1",
              transform: "translateY(0)",
            },
          },
          "fade-in": {
            "0%": {
              opacity: "0",
            },
            "100%": {
              opacity: "1",
            },
          },
          "scale-in": {
            "0%": {
              opacity: "0",
              transform: "scale(0.96)",
            },
            "100%": {
              opacity: "1",
              transform: "scale(1)",
            },
          },
          "float": {
            "0%, 100%": {
              transform: "translateY(0px)",
            },
            "50%": {
              transform: "translateY(-10px)",
            },
          },
        },
        animation: {
          "accordion-down": "accordion-down 0.2s ease-out",
          "accordion-up": "accordion-up 0.2s ease-out",
          "fade-in-up": "fade-in-up 0.8s ease-out",
          "fade-in": "fade-in 0.6s ease-out",
          "scale-in": "scale-in 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
          "float": "float 3s ease-in-out infinite",
        },
      },
    },
	plugins: [animate, scrollbar],
    
} satisfies Config;
