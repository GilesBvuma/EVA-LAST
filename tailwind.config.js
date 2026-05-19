/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#111111',
          800: '#1a1a1a',
          700: '#222222',
          600: '#2d2d2d',
          500: '#3a3a3a',
        },
        wood: {
          DEFAULT: '#8B5E3C',
          light: '#C49A6C',
          dark: '#5C3D1E',
          50: '#fdf5ee',
        },
        bronze: {
          DEFAULT: '#B5121B',
          light: '#D91621',
          dark: '#8A0D14',
        },
        cream: '#F5F0E8',
        parchment: '#EDE0CC',
      },
      fontFamily: {
        display: ['var(--font-montserrat)', 'Montserrat', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'bronze-gradient': 'linear-gradient(135deg, #B5121B 0%, #D91621 50%, #8A0D14 100%)',
        'wood-gradient': 'linear-gradient(135deg, #5C3D1E 0%, #8B5E3C 50%, #C49A6C 100%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
