import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: 'oklch(0.13 0.008 20 / <alpha-value>)',
          900: 'oklch(0.17 0.010 20 / <alpha-value>)',
          800: 'oklch(0.23 0.012 20 / <alpha-value>)',
          700: 'oklch(0.30 0.014 20 / <alpha-value>)',
        },
        crimson: {
          DEFAULT: 'oklch(0.55 0.225 25 / <alpha-value>)',
          hover: 'oklch(0.60 0.230 25 / <alpha-value>)',
          deep: 'oklch(0.45 0.195 25 / <alpha-value>)',
          bright: 'oklch(0.71 0.195 25 / <alpha-value>)',
          soft: 'oklch(0.95 0.032 25 / <alpha-value>)',
        },
        saddle: {
          DEFAULT: 'oklch(0.60 0.105 55 / <alpha-value>)',
          soft: 'oklch(0.92 0.035 55 / <alpha-value>)',
        },
        stone: {
          50: 'oklch(0.975 0.004 25 / <alpha-value>)',
          100: 'oklch(0.945 0.006 25 / <alpha-value>)',
          200: 'oklch(0.89 0.008 25 / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'oklch(0.16 0.010 20 / <alpha-value>)',
          muted: 'oklch(0.42 0.012 20 / <alpha-value>)',
          light: 'oklch(0.96 0.004 25 / <alpha-value>)',
          'light-muted': 'oklch(0.76 0.010 25 / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
      borderRadius: {
        none: '0px',
        sm: '4px',
        DEFAULT: '6px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        full: '9999px',
      },
    },
  },
  plugins: [],
};

export default config;
