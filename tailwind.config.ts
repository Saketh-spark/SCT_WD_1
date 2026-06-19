import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: '#7c3aed',
        accentLight: '#a78bfa',
        accentCyan: '#06b6d4',
        bgPrimary: '#0a0a0f',
        bgSecondary: '#0f0f1a',
        textSecondary: '#94a3b8',
        border: 'rgba(255,255,255,0.07)',
      },
      fontFamily: {
        grotesk: ['var(--font-grotesk)', 'Space Grotesk', 'sans-serif'],
        inter: ['var(--font-inter)', 'Inter', 'sans-serif'],
      },
      animation: {
        drift1: 'drift1 20s ease-in-out infinite alternate',
        drift2: 'drift2 18s ease-in-out infinite alternate',
        'bounce-slow': 'bounce 2s ease-in-out infinite',
        fadeIn: 'fadeIn 0.5s ease forwards',
      },
      keyframes: {
        drift1: {
          to: { transform: 'translate(80px, 60px)' }
        },
        drift2: {
          to: { transform: 'translate(-70px, -50px)' }
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' }
        }
      },
    },
  },
  plugins: [],
};
export default config;
