/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF6F1',
        sand: '#E8D9C5',
        warm: '#C9A87C',
        deep: '#2A1F14',
        muted: '#7A6552',
        rose: '#D4A5A5',
        accent: '#B8845A',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Jost', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
