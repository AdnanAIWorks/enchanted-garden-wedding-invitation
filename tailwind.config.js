/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          900: '#0B170E',
          850: '#0F2415',
          800: '#142E1B',
          700: '#1B3D24',
          600: '#265332',
          500: '#346D43',
        },
        ivory: {
          50: '#FDFCF7',
          100: '#FAF8EE',
          200: '#F5F2E8',
          300: '#EDE7D5',
          400: '#E0D6BC',
        },
        champagne: {
          50: '#FCFAF5',
          100: '#F8F3E8',
          200: '#EFE4CD',
          300: '#E4D1AC',
          400: '#D5BA86',
          500: '#C5A059',
          600: '#AA8542',
        },
        gold: {
          300: '#F3E5AB',
          400: '#D4AF37',
          500: '#C5A059',
          600: '#9E7D36',
        },
        blush: {
          50: '#FFF9F9',
          100: '#FDF0F0',
          200: '#F8DFE2',
          300: '#EFC5C9',
          400: '#E2A4AA',
        },
        candlelight: {
          100: '#FFF6E5',
          200: '#FFECC7',
          300: '#FFD999',
          400: '#FFC066',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Cinzel', 'Georgia', 'serif'],
        cinzel: ['Cinzel', 'serif'],
        sans: ['Montserrat', '"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        script: ['"Pinyon Script"', '"Alex Brush"', '"Great Vibes"', 'cursive'],
      },
      letterSpacing: {
        'widest-lux': '0.35em',
        'ultra-wide': '0.5em',
      }
    },
  },
  plugins: [],
}
