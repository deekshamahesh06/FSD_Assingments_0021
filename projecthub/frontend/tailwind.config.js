/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f4f3ff',
          100: '#ebe9fe',
          200: '#d9d6fe',
          300: '#bdb4fe',
          400: '#9b8afb',
          500: '#7c5cf7',
          600: '#5844eb',
          700: '#4d37db',
          800: '#3f2cb8',
          900: '#352697',
          950: '#1f1367',
        },
        sidebar: {
          start: '#15082d',
          mid: '#1f0d44',
          end: '#2a115a',
          active: '#3c1d7e',
          hover: 'rgba(255, 255, 255, 0.08)',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
