/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f5f5',
          100: '#e7e5e4',
          500: '#52525b',
          600: '#27272a',
          700: '#18181b',
        },
        success: '#18b56a',
        danger: '#ef5d68',
        ink: '#0f172a',
      },
      boxShadow: {
        panel: '0 18px 50px -22px rgba(15, 23, 42, 0.22)',
        soft: '0 10px 30px -18px rgba(15, 23, 42, 0.18)',
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(circle at top left, rgba(24,24,27,0.11), transparent 34%), radial-gradient(circle at top right, rgba(115,115,115,0.12), transparent 28%)',
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
