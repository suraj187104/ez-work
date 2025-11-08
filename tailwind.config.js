/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'peach-50': '#FEF5F5',
        'peach-100': '#FBE6E6',
        'peach-200': '#F4D6D6',
        'brand-orange': '#F15A29',
        'brand-brown': '#5F4635',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['"Poppins"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 20px 45px rgba(95, 70, 53, 0.15)',
      },
      backgroundImage: {
        'dotted-wave': 'radial-gradient(circle at 1px 1px, rgba(241, 90, 41, 0.25) 1px, transparent 0)',
      },
    },
  },
  plugins: [],
}

