/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Inter"', 'ui-sans-serif', 'sans-serif'],
      },
      maxWidth: {
        'screen-xl': '1280px',
      },
      colors: {
        ink: {
          DEFAULT: '#050914',
          soft: '#070c1a',
        },
      },
    },
  },
  plugins: [],
};
