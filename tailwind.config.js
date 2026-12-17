/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fff9f9',
          100: '#fff1f1',
          200: '#ffe4e4',
          300: '#ffd0d0',
          800: '#9e5252',
          900: '#7a3939',
        },
        burgundy: {
          light: '#b66767',
          DEFAULT: '#9e5252',
          dark: '#7c3838',
          deep: '#5a2222',
        },
        olive: {
          50: '#fbf9f2',
          100: '#f5f2e8',
          200: '#e5e0cf',
          500: '#8c8a77',
          600: '#72705f',
          700: '#5a584a',
          800: '#434237',
        },
      },
      fontFamily: {
        cormorant: ['"Cormorant Infant"', 'serif'],
        brush: ['"Alex Brush"', 'cursive'],
        sans: ['"DM Sans"', 'sans-serif'],
        ibarra: ['"Ibarra Real Nova"', 'serif'],
        inter: ['"Inter"', 'sans-serif'],
        tangerine: ['"Tangerine"', 'cursive'],
        garamond: ['"EB Garamond"', 'serif'],
        borel: ['"Borel"', 'cursive'],
        playfair: ['"Playfair Display"', 'serif'],
        jakarta: ['"Plus Jakarta Sans"', 'sans-serif'],
        belanosima: ['"Belanosima"', 'sans-serif'],
        belleza: ['"Belleza"', 'sans-serif'],
        poppins: ['"Poppins"', 'sans-serif'],
        bebas: ['"Bebas Neue"', 'cursive', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-8px) rotate(2deg)' },
        },
        flutter: {
          '0%, 100%': { transform: 'scale(1) rotate(0deg)' },
          '50%': { transform: 'scale(1.06, 0.94) rotate(-3deg)' },
        },
        pulseSlow: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.03)', opacity: '0.95' },
        },
        doorOpen: {
          '0%': { transform: 'scale(1) translateY(0)', opacity: '1' },
          '100%': { transform: 'scale(2.2) translateY(30px)', opacity: '0' },
        },
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        flutter: 'flutter 3s ease-in-out infinite',
        pulseSlow: 'pulseSlow 2.5s ease-in-out infinite',
        doorOpen: 'doorOpen 1.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
    },
  },
  plugins: [],
}
