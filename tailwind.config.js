/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        te: {
          black: '#000000',
          red: '#E30613',
          yellow: '#FFD100',
          gray: '#2B2B2B',
          ivory: '#F7F5F2',
        },
      },
      fontFamily: {
        display: ['Oswald', 'ui-sans-serif', 'sans-serif'],
        body: ['Montserrat', 'ui-sans-serif', 'sans-serif'],
        accent: ['"Permanent Marker"', 'cursive'],
      },
      maxWidth: {
        site: '1240px',
      },
    },
  },
  plugins: [],
}
