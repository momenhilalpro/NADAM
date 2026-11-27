/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{html,js}', './public/**/*.js'],
  theme: {
    extend: {
      colors: {
        white: '#FFFFFF',
        black: '#0F172A',
        amazon: {
          navy: '#1E3A8A',
          lightNavy: '#1E3A8A',
          yellow: '#1E3A8A',
          orange: '#1D4ED8',
          orangeHover: '#1E40AF',
          lightBg: '#F8FAFC',
          grayText: '#475569',
          blueLink: '#1D4ED8',
          redDeal: '#B91C1C',
          greenStock: '#15803D'
        },
        emerald: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#1D4ED8',
          400: '#1E3A8A',
          500: '#1E3A8A',
          600: '#1D4ED8',
          700: '#1E40AF',
          800: '#1E3A8A',
          900: '#1E3A8A',
          950: '#172554'
        }
      },
      fontFamily: {
        cairo: ['Cairo', 'sans-serif']
      }
    }
  },
  plugins: []
};
