import type { Config } from 'tailwindcss';
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#000000', navy: '#00086b', brand: '#6d3df0', sky: '#43b0ec', mint: '#27ebc0',
        violet: '#9b5cff', line: '#2b2b2f', panel: '#0b0b0d',
      },
      fontFamily: { sans: ['"Instrument Sans Variable"', 'Instrument Sans', 'system-ui', 'sans-serif'] },
      letterSpacing: { tightest: '-0.035em' },
    },
  },
  plugins: [],
} satisfies Config;
