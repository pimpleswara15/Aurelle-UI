/** @type {import('tailwindcss').Config} */
export default {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pearl: '#FAF8F6',
        lavender: '#E9E0F2',
        plum: '#29152F',
        champagne: '#C6A46C',
        'aged-gold': '#7D5E2F',
        ivory: '#F4EFE8',
        rose: '#D9BFC7',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        atelier: '0.24em',
        editorial: '0.16em',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
