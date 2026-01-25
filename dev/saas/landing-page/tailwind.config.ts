import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        // Arcade-inspired color palette
        arcade: {
          blue: {
            start: '#2142E7',
            end: '#03B5ED',
            gradient: 'linear-gradient(135deg, #2142E7 0%, #03B5ED 100%)',
          },
          navy: '#111827',
          gray: {
            border: 'rgba(17, 24, 39, 0.10)',
          }
        },
      },
      borderColor: {
        DEFAULT: "hsl(var(--border))",
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.02em',
        tight: '-0.01em',
      },
      borderRadius: {
        'arcade': '80px',
        'arcade-md': '40px',
        'arcade-sm': '20px',
      },
      backdropBlur: {
        'arcade': '16px',
      },
      blur: {
        'huge': '160px',
      },
      boxShadow: {
        'arcade-sm': '0 1px 2px 0 rgba(33, 66, 231, 0.05)',
        'arcade': '0 4px 12px 0 rgba(33, 66, 231, 0.1)',
        'arcade-md': '0 8px 24px 0 rgba(33, 66, 231, 0.12)',
        'arcade-lg': '0 16px 32px 0 rgba(33, 66, 231, 0.15)',
        'arcade-xl': '0 24px 48px 0 rgba(33, 66, 231, 0.18)',
        'arcade-2xl': '0 32px 64px 0 rgba(33, 66, 231, 0.20)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.6, 0.6, 0, 1)',
        'fade-in-delayed': 'fadeIn 1s cubic-bezier(0.6, 0.6, 0, 1) 0.6s',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.6, 0.6, 0, 1)',
        'slide-up-delayed': 'slideUp 1s cubic-bezier(0.6, 0.6, 0, 1) 0.6s',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s cubic-bezier(0.6, 0.6, 0, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      transitionTimingFunction: {
        'arcade': 'cubic-bezier(0.6, 0.6, 0, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config;
