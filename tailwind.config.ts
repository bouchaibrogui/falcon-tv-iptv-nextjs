import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Steel grey + sky blue theme for Falcon TV IPTV, orange #ffa51f accents.
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#f0f9ff',
        brand: { DEFAULT: '#ffa51f', light: '#ffc93c', dark: '#e07b00' },
        gold: { DEFAULT: '#ffa51f', light: '#ffc93c', pale: '#ffe1a1', dark: '#e07b00' },
        steel: { DEFAULT: '#475569', light: '#64748b', dark: '#1e293b', pale: '#f1f5f9' },
        sky: { DEFAULT: '#0ea5e9', light: '#38bdf8', pale: '#e0f2fe', dark: '#0369a1' },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
