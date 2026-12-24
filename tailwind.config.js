/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        obsidian: '#1A1B23',
        graphite: '#23242E',
        lavender: '#8E7CF0',
        violet: '#5E4ED8',
        sage: '#8AC985',
        butter: '#FCD574',
        blush: '#FFAEC6',
      },
    },
  },
  plugins: [],
};
