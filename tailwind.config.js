/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        display: ['Anton', 'Impact', 'Arial Narrow', 'sans-serif'],
      },
      colors: {
        // Palette taken from the promo video: night navy, warm cream, champagne gold.
        // slate/gray are remapped so every neutral in the UI follows it.
        slate: {
          50: '#faf6f0', 100: '#f3ece2', 200: '#e7ddcf', 300: '#d2c6b5', 400: '#a69d92',
          500: '#6c6880', 600: '#4f4f6b', 700: '#363856', 800: '#22243f', 900: '#15172e', 950: '#0b0c1d',
        },
        gray: {
          50: '#faf6f0', 100: '#f3ece2', 200: '#e7ddcf', 300: '#d2c6b5', 400: '#a69d92',
          500: '#6c6880', 600: '#4f4f6b', 700: '#363856', 800: '#22243f', 900: '#15172e', 950: '#0b0c1d',
        },
        sky: {
          300: '#ecd6b2', 400: '#d9b27f', 500: '#c18a4f',
        },
        // Brand colours come from CSS variables so a visual style can re-skin the site.
        brand: {
          50: 'rgb(var(--brand-50) / <alpha-value>)',
          100: 'rgb(var(--brand-100) / <alpha-value>)',
          200: 'rgb(var(--brand-200) / <alpha-value>)',
          300: 'rgb(var(--brand-300) / <alpha-value>)',
          400: 'rgb(var(--brand-400) / <alpha-value>)',
          500: 'rgb(var(--brand-500) / <alpha-value>)',
          600: 'rgb(var(--brand-600) / <alpha-value>)',
          700: 'rgb(var(--brand-700) / <alpha-value>)',
          800: 'rgb(var(--brand-800) / <alpha-value>)',
          900: 'rgb(var(--brand-900) / <alpha-value>)',
          950: 'rgb(var(--brand-950) / <alpha-value>)',
        },
        accent: {
          400: 'rgb(var(--accent-400) / <alpha-value>)',
          600: 'rgb(var(--accent-600) / <alpha-value>)',
        },
        terminal: {
          green: '#22c55e',
          cyan: '#d9b27f',
          amber: '#f59e0b',
        },
        console: {
          page: '#0b0c1d',
          surface: '#12142b',
          elevated: '#1a1c36',
          border: '#2b2d4b',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.6s ease-out forwards',
        'terminal-blink': 'terminalBlink 1s step-end infinite',
        'float': 'float 8s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          from: { opacity: '0', transform: 'translateX(-50px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          from: { opacity: '0', transform: 'translateX(50px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        terminalBlink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
};
