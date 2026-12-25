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
          light: '#FFFFFF',
          dark: '#050505',
        },
        surface: {
          light: '#F7F7F7',
          dark: '#111111',
        },
        ink: {
          light: '#0A0A0A',
          dark: '#FAFAFA',
        },
        muted: {
          light: '#525252',
          dark: '#A3A3A3',
        },
        accent: {
          DEFAULT: '#EA580C',
          soft: '#F97316',
        },
        line: {
          light: '#E5E5E5',
          dark: '#242424',
        },
      },
      letterSpacing: {
        eyebrow: '0.16em',
      },
    },
  },
  plugins: [],
};
