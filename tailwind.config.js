/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        sage: {
          50: '#f4f7f4',
          100: '#e4ece4',
          200: '#c9d9c9',
          300: '#a0bda0',
          400: '#729a72',
          500: '#527c52',
          600: '#3f6340',
          700: '#334f34',
          800: '#2a402b',
          900: '#233524',
        },
        sand: {
          50: '#fdfaf5',
          100: '#f9f2e4',
          200: '#f2e4c8',
          300: '#e8cfa0',
          400: '#dbb571',
          500: '#d09d4e',
          600: '#b98040',
          700: '#9a6435',
          800: '#7d502e',
          900: '#664128',
        },
      },
    },
  },
  plugins: [],
}
