import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: '#8B9A7D',
          light: '#9AA88D',
          dark: '#6B7A5D',
        },
        ivory: {
          DEFAULT: '#FFFEF8',
          light: '#FFFEF8',
          dark: '#F8F6F3',
        },
        dustyrose: {
          DEFAULT: '#D4A5A5',
          light: '#E4B5B5',
          dark: '#C49494',
        },
        forest: {
          DEFAULT: '#2C4C3B',
          light: '#3C5C4B',
          dark: '#1C3C2B',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Playfair Display', 'serif'],
      },
      backgroundImage: {
        'floral-gradient': 'linear-gradient(135deg, #FFFEF8 0%, #F8F6F3 100%)',
        'sage-gradient': 'linear-gradient(135deg, #8B9A7D 0%, #6B7A5D 100%)',
        'rose-gradient': 'linear-gradient(135deg, #D4A5A5 0%, #C49494 100%)',
      },
    },
  },
  plugins: [],
};

export default config;