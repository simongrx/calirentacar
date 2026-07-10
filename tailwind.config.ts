import type { Config } from 'tailwindcss';

// Design system tokens from CLAUDE.md — brand colors, fonts and elevations.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'red-primary': '#D32F2F',
        'red-dark': '#B71C1C',
        'red-darker': '#8B0000',
        'blue-support': '#1976D2',
        'yellow-accent': '#FFD700',
        'green-success': '#4CAF50',
        'gray-light': '#F5F5F5',
        'gray-border': '#E0E0E0',
        'text-dark': '#1F1F1F',
        'text-body': '#333333',
        whatsapp: '#25D366',
      },
      fontFamily: {
        heading: ['"DM Sans"', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'elevation-1': '0 2px 4px rgba(0,0,0,0.1)',
        'elevation-2': '0 4px 8px rgba(0,0,0,0.12)',
        'elevation-3': '0 8px 16px rgba(0,0,0,0.15)',
        'elevation-4': '0 12px 24px rgba(0,0,0,0.18)',
      },
      keyframes: {
        'bounce-soft': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(8px)' },
        },
        'pulse-soft': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.06)', opacity: '0.9' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        shine: {
          '0%': { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '0% center' },
        },
        'glow-pulse': {
          '0%, 100%': { filter: 'drop-shadow(0 0 6px rgba(211,47,47,0.35))' },
          '50%': { filter: 'drop-shadow(0 0 20px rgba(211,47,47,0.65))' },
        },
      },
      animation: {
        // CSS-driven (compositor) — cheaper than a JS animation loop
        'bounce-soft': 'bounce-soft 1.6s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
        marquee: 'marquee 35s linear infinite',
        shine: 'shine 3.5s linear infinite',
        'glow-pulse': 'glow-pulse 2.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
