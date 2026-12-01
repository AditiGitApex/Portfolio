/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        canvas: {
          light: '#FAF8F5',
          dark: '#111110',
        },
        surface: {
          light: '#F2EFEA',
          dark: '#1A1917',
        },
        ink: {
          light: '#161513',
          dark: '#F3F1EC',
        },
        muted: {
          light: '#64605A',
          dark: '#A39E94',
        },
        accent: {
          DEFAULT: '#C4623F',
          soft: '#D97B59',
        },
        line: {
          light: '#E6E1D8',
          dark: '#2A2824',
        },
      },
      letterSpacing: {
        eyebrow: '0.16em',
      },
    },
  },
  plugins: [],
};
