/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        noche: '#0B1220',
        hielo: '#E6F4F8',
        blanco: '#FFFFFF',
        cielo: '#38BDF8',
        indigo: '#6366F1',
        turquesa: '#2DD4BF',
        'turquesa-profundo': '#0D9488',
      },
      backgroundImage: {
        'degradado-cinta': 'linear-gradient(135deg, #38BDF8 0%, #6366F1 100%)',
        'degradado-ruta': 'linear-gradient(135deg, #2DD4BF 0%, #38BDF8 100%)',
      },
    },
  },
  plugins: [],
};
