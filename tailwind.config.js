/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: '#d4a853',
        'gold-light': '#f0c060',
        'dark-1': '#111827',
        'dark-2': '#1f2937',
        'dark-3': '#374151',
        'app-black': '#0a0a0a',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        noto: ['"Noto Sans TC"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
