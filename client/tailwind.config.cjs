/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        background: '#0f172a',
        surface: '#0b1220',
        surfaceSoft: '#020617',
        accent: '#38bdf8',
        accentSoft: '#0ea5e9'
      }
    }
  },
  plugins: []
};

