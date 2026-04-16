import type { Config } from 'tailwindcss';

// eslint-disable-next-line ts/no-require-imports
const flowbite = require('flowbite-react/tailwind');

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    flowbite.content(),
    './node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      spacing: {
        20: '5.5rem',
      },
      screens: {
        xs: '525px',
        xxs: '435px',
        xbl: '1408px',
      },
      colors: {
        // New Default Colors (Named by ChatGPT)
        amberGold: '#FFB800',
        limeGreen: '#7CC23A',
        freshGreen: '#74BE2D',
        blazeOrange: '#FF5C00',
        royalBlue: '#427DE1',

        lightBlue: '#43B0E5',
        deepSkyBlue: '#485DC5',
        silverMist: '#A5A8A8',
        darkblue: '#3A0CA3',
        white: '#FFFFFF',
        titlefield: '#062E5F',
      },
      dropShadow: {
        '4xl': '0 4px 4px rgba(0, 0, 0, 0.25)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      },
      animation: {
        marquee: 'marquee 5s linear infinite',
      }
    },
    fontSize: {
      'xs': 'clamp(0.4rem, 0.75vw, 1rem)',
      'sm': 'clamp(0.5rem, 0.875vw, 1.125rem)',
      'base': 'clamp(0.6rem, 1vw, 1.25rem)',
      'lg': 'clamp(0.7rem, 1.1vw, 1.375rem)',
      'xl': 'clamp(0.8rem, 1.25vw, 1.5rem)',
      '2xl': 'clamp(1rem, 1.5vw, 1.75rem)',
      '3xl': 'clamp(1.25rem, 1.875vw, 2.25rem)',
      '4xl': 'clamp(1.5rem, 2.25vw, 2.75rem)',
    },
  },
  plugins: [flowbite.plugin()],
} satisfies Config;
