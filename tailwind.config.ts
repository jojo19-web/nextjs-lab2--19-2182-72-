import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 0 20px rgba(56, 189, 248, 0.15)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top, rgba(56, 189, 248, 0.15), transparent 35%), linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
