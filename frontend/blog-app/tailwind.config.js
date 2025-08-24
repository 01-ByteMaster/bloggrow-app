
import plugin from  "tailwindcss/plugin"
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}", // adjust if your files are elsewhere
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00A7F3',
      },
      fontFamily: {
        display: ['"Roboto"', 'sans-serif'],
      },
      screens: {
        '3xl': '1920px',
      },
    },
  },
  plugins: [
    plugin(function ({ addBase, theme }) {
      addBase({
        ':root': {
          '--font-display': theme('fontFamily.display').join(', '),
          '--color-primary': theme('colors.primary'),
          '--breakpoint-3xl': theme('screens.3xl'),
        },
      });
    }),
  ],
}