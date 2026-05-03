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
        sky: {
          50: '#f0f9ff',
          100: '#dff0ff',
          200: '#b9dffe',
          300: '#7cc5fd',
          400: '#38a5f8',
          500: '#0e87e4',
          600: '#026bbf',
          700: '#03569b',
          800: '#054480',
          900: '#073568',
        },
        mist: {
          50: '#f5f9ff',
          100: '#eaf3ff',
          200: '#d3e7ff',
          300: '#b3d2ff',
          400: '#84b4f8',
          500: '#5892e8',
          600: '#3c72ca',
          700: '#2d57a6',
          800: '#1e3f82',
          900: '#152e65',
        },
      },
    },
  },
  plugins: [],
}
