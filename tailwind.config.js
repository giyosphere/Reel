/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: '#C9A84C',
        'gold-light': '#D4B558',
        'bg-primary': '#FAFAF8',
        'bg-card': '#F0EFEB',
        'bg-section': '#F4F3EF',
        'text-primary': '#0C0C0C',
        'text-muted': '#6E6E6E',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'cursive'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
