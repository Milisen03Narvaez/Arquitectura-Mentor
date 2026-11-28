/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        noche: '#0B1220',
        cielo: '#38BDF8',
        indigoMentor: '#6366F1',
        turquesa: '#2DD4BF',
      },
    },
  },
  plugins: [],
};
