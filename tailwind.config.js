/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs': '375px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4F46E5',
          50: '#EEEEFF',
          100: '#E0DFFF',
          200: '#C7C5FF',
          300: '#A5A1FF',
          400: '#8078FF',
          500: '#4F46E5',
          600: '#4038D1',
          700: '#342DB8',
          800: '#2A249A',
          900: '#1E1B4B',
        },
        dark: {
          DEFAULT: '#1E1B4B',
          nav: '#1a1740',
        }
      },
    },
  },
  plugins: [],
}
