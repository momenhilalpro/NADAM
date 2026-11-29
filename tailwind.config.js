/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{html,js}', './public/**/*.js'],
  theme: {
    extend: {
      colors: {
        white: '#FFFFFF',
        black: '#0F172A',
        amazon: {
          navy: '#131921',
          lightNavy: '#232F3E',
          yellow: '#FF9900',
          orange: '#FFA41C',
          orangeHover: '#FA8900',
          lightBg: '#EAEDED',
          grayText: '#565959',
          blueLink: '#007185',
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
