/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fbf7ec',
          100: '#f5ecd0',
          200: '#ead9a4',
          300: '#dfc477',
          400: '#d4af55',
          500: '#c59b3c',
          600: '#a57c2c',
          700: '#826023',
          800: '#5f4620',
          900: '#3d2e16',
        },
        forest: {
          50: '#eef5f1',
          100: '#d3e6dc',
          200: '#a8cdb8',
          300: '#73ad90',
          400: '#4a8a6d',
          500: '#2f6b52',
          600: '#22543f',
          700: '#1b4333',
          800: '#133126',
          900: '#0b1f18',
        },
        ink: {
          50: '#f5f4f1',
          100: '#e4e2dc',
          200: '#c7c4bb',
          300: '#a19d92',
          400: '#7d7a70',
          500: '#5d5b53',
          600: '#43413b',
          700: '#2a2925',
          800: '#171614',
          900: '#0b0b0a',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        'scroll-hint': {
          '0%, 100%': { transform: 'translateY(0)', opacity: '1' },
          '50%': { transform: 'translateY(8px)', opacity: '0.4' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 1.2s ease-out both',
        'pulse-ring': 'pulse-ring 2s cubic-bezier(0.22, 1, 0.36, 1) infinite',
        'scroll-hint': 'scroll-hint 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
