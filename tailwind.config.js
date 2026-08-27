/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mandal: {
          saffron: '#FF6B00',
          saffronHover: '#E65100',
          saffronLight: '#FFF4EB',
          deepMaroon: '#4A0817',
          deepMaroonDark: '#3B0712',
          deepMaroonLight: '#680D22',
          ivory: '#FAF8F5',
          ivoryCard: '#FFFFFF',
          gold: '#D97706',
          goldLight: '#FEF3C7',
          expenseRed: '#DC2626',
          expenseRedLight: '#FEE2E2',
          incomeGreen: '#059669',
          incomeGreenLight: '#D1FAE5'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        devanagari: ['"Noto Sans Devanagari"', 'Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}
