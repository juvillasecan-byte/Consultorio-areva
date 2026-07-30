/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        /* Medical Teal brand palette */
        brandTeal: '#0AAE9A',
        brandTealLight: '#14B8A6',
        brandBlue: '#0B9BB6',

        /* Neutrals */
        brandSurface: 'rgba(255,255,255,0.72)',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(2, 6, 23, 0.10)',
        primary: '0 18px 50px rgba(10, 174, 154, 0.22)',
      },
      borderRadius: {
        xl: '1rem',
      },
    },
  },
  plugins: [],
}


