/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: '#050508',
        charcoal: '#0B0B14',
        surface: '#11111F',
        violetGlow: '#7C3AED',
        purpleGlow: '#A855F7',
        electric: '#38BDF8',
      },
      boxShadow: {
        glow: '0 0 32px rgba(124, 58, 237, 0.22)',
        'glow-blue': '0 0 32px rgba(56, 189, 248, 0.22)',
      },
    },
  },
  plugins: [],
};
