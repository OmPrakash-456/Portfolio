/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        surface: {
          obsidian: '#06070b',
          charcoal: '#0c0f17',
          elevated: '#121624',
        },
        accent: {
          blue: '#3b82f6',
          cyan: '#38bdf8',
          purple: '#8b5cf6',
        },
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
        'grid-light':
          'linear-gradient(to right, rgba(15,23,42,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.045) 1px, transparent 1px)',
      },
      boxShadow: {
        glow: '0 0 40px -12px rgba(59, 130, 246, 0.35)',
        'glow-purple': '0 0 40px -12px rgba(139, 92, 246, 0.35)',
      },
    },
  },
  plugins: [],
};
