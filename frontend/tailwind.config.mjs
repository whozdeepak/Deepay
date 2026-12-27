/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
    './src/app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary: Vibrant Saffron Orange
        brand: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#ff6f00',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        // Secondary: India Green
        accent: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#16a34a',
          600: '#138808',
          700: '#166534',
          800: '#14532d',
          900: '#0b381d',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(11, 30, 91, 0.14)',
        orange: '0 10px 24px -8px rgba(255, 111, 0, 0.45)',
        green: '0 10px 24px -8px rgba(19, 136, 8, 0.4)',
        card: '0 2px 6px rgba(11, 30, 91, 0.04), 0 12px 30px -16px rgba(11, 30, 91, 0.12)',
      },
    },
  },
  plugins: [],
};
