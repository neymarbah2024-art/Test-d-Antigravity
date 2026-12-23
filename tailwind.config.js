/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: '#05070B',
        surface: '#0B101B',
        card: '#101726',
        electric: {
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7',
        },
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(56, 189, 248, 0.25)',
        'glow-sm': '0 0 20px -5px rgba(56, 189, 248, 0.2)',
      },
    },
  },
  plugins: [],
};
