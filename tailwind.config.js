/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary Pink
        pink: {
          50: '#fef7f9',
          100: '#fdeef3',
          200: '#fbdde7',
          300: '#f8c4d4',
          400: '#f29db4',
          500: '#e87395',
          600: '#d94d77',
          700: '#b83a5c',
          800: '#97334d',
          900: '#7d2e41',
        },
        // Lavender
        lavender: {
          50: '#faf8fc',
          100: '#f4f0f9',
          200: '#eae4f3',
          300: '#d9cbe8',
          400: '#c4aaDa',
          500: '#ab86c7',
          600: '#8d62ae',
          700: '#734a8f',
          800: '#5e3d73',
          900: '#4f345f',
        },
        // Cream
        cream: {
          50: '#fffcfa',
          100: '#fef9f5',
          200: '#fcf3ea',
          300: '#f8e8d6',
          400: '#f2d9bc',
          500: '#e9c5a0',
          600: '#dcaa80',
          700: '#c18e62',
          800: '#9f7450',
          900: '#835e43',
        },
        // Soft neutrals
        rose: {
          50: '#fffafb',
          100: '#fff5f7',
          200: '#ffebef',
          300: '#ffdce3',
          400: '#ffc5d1',
          500: '#ffa0b3',
          600: '#ff6b8a',
          700: '#ed3e61',
          800: '#c92d4d',
          900: '#a42842',
        },
        // Gold accent for luxury feel
        gold: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Lato', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'card': '0 4px 20px -2px rgba(0, 0, 0, 0.08), 0 12px 25px -5px rgba(0, 0, 0, 0.05)',
        'luxury': '0 10px 40px -10px rgba(0, 0, 0, 0.12), 0 20px 50px -15px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
};
