module.exports = {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(220, 12%, 90%)",
        input: "hsl(220, 12%, 90%)",
        ring: "hsl(198, 100%, 50%)",
        background: "hsl(0, 0%, 100%)",
        foreground: "hsl(220, 25%, 10%)",
        primary: {
          DEFAULT: "hsl(198, 100%, 50%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        secondary: {
          DEFAULT: "hsl(198, 98%, 42%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        tertiary: {
          DEFAULT: "hsl(265, 70%, 55%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        neutral: {
          DEFAULT: "hsl(220, 15%, 12%)",
          foreground: "hsl(0, 0%, 98%)",
        },
        success: {
          DEFAULT: "hsl(152, 55%, 45%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        warning: {
          DEFAULT: "hsl(35, 90%, 55%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        destructive: {
          DEFAULT: "hsl(0, 84%, 60%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        muted: {
          DEFAULT: "hsl(220, 15%, 95%)",
          foreground: "hsl(220, 10%, 40%)",
        },
        accent: {
          DEFAULT: "hsl(220, 15%, 95%)",
          foreground: "hsl(220, 25%, 10%)",
        },
        popover: {
          DEFAULT: "hsl(0, 0%, 100%)",
          foreground: "hsl(220, 25%, 10%)",
        },
        card: {
          DEFAULT: "hsl(0, 0%, 100%)",
          foreground: "hsl(220, 25%, 10%)",
        },
        gray: {
          50: "hsl(0, 0%, 98%)",
          100: "hsl(220, 15%, 95%)",
          200: "hsl(220, 12%, 90%)",
          300: "hsl(220, 10%, 80%)",
          400: "hsl(220, 10%, 65%)",
          500: "hsl(220, 10%, 50%)",
          600: "hsl(220, 10%, 40%)",
          700: "hsl(220, 10%, 30%)",
          800: "hsl(220, 15%, 20%)",
          900: "hsl(220, 25%, 10%)",
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        lg: "12px",
        md: "10px",
        sm: "8px",
      },
      spacing: {
        '4': '1rem',
        '8': '2rem',
        '12': '3rem',
        '16': '4rem',
        '24': '6rem',
        '32': '8rem',
        '48': '12rem',
        '64': '16rem',
      },
      backgroundImage: {
        'gradient-1': 'linear-gradient(135deg, hsl(198, 100%, 55%), hsl(265, 70%, 55%))',
        'gradient-2': 'linear-gradient(180deg, hsl(198, 98%, 42%), hsl(210, 15%, 20%))',
        'button-border-gradient': 'linear-gradient(90deg, hsl(198, 100%, 50%), hsl(265, 70%, 55%))',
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
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
