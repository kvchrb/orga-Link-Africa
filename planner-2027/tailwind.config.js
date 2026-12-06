/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Fond très sombre + nuances de surface
        ink: {
          900: '#0a0a0a', // fond app
          800: '#101012', // surface
          700: '#17171a', // carte
          600: '#1f1f23', // carte surélevée
          500: '#2a2a30', // bordure claire
        },
        // Accent turquoise / teal
        teal: {
          DEFAULT: '#2dd4bf',
          soft: '#5eead4',
          deep: '#14b8a6',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(45,212,191,0.25), 0 0 20px -2px rgba(45,212,191,0.35)',
        'glow-sm': '0 0 12px -2px rgba(45,212,191,0.4)',
        card: '0 1px 2px rgba(0,0,0,0.4), 0 8px 24px -12px rgba(0,0,0,0.6)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pop': {
          '0%': { transform: 'scale(0.9)' },
          '60%': { transform: 'scale(1.06)' },
          '100%': { transform: 'scale(1)' },
        },
        'ring-pulse': {
          '0%,100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.35s ease-out both',
        'pop': 'pop 0.3s ease-out',
        'ring-pulse': 'ring-pulse 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
