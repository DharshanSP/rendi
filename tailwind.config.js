/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        imdb: '#f5c518',
        dark: '#07080f',
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      backdropBlur: {
        glass: '16px',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
        glow: '0 0 20px rgba(245, 197, 24, 0.25)',
      },
      animation: {
        'float': 'float-bg 20s infinite alternate ease-in-out',
        'slide-up': 'hero-slide-up 0.8s 0.3s forwards cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        'float-bg': {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '100%': { transform: 'translate(5%, 5%) scale(1.1)' },
        },
        'hero-slide-up': {
          to: { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
