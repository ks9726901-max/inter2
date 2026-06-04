/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        ivory: {
          DEFAULT: '#FAF9F6',
          dark: '#F4F1EA',
          light: '#FFFDF9',
        },
        charcoal: {
          DEFAULT: '#121212',
          light: '#1E1E1E',
          dark: '#0A0A0A',
          muted: '#2A2A2A',
          glass: 'rgba(18, 18, 18, 0.8)',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E8C547',
          dark: '#AA7C11',
          bronze: '#C5A880',
        },
      },
      letterSpacing: {
        widest: '.2em',
        ultra: '.3em',
      },
      backgroundImage: {
        'luxury-gradient': 'linear-gradient(135deg, #1E1E1E 0%, #121212 100%)',
        'gold-gradient': 'linear-gradient(135deg, #E8C547 0%, #D4AF37 50%, #AA7C11 100%)',
      },
      boxShadow: {
        'gold-soft': '0 4px 20px -2px rgba(212, 175, 55, 0.15)',
        'luxury': '0 20px 40px -15px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
}
