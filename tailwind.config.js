/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#05070d',
        surface: '#0b0f1a',
        line: 'rgba(148, 163, 184, 0.14)',
        primary: '#22d3ee',
        secondary: '#8b5cf6',
        accent: '#34d399',
        muted: '#94a3b8',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      animation: {
        'float-slow': 'float 7s ease-in-out infinite',
        'aurora-1': 'aurora1 24s ease-in-out infinite alternate',
        'aurora-2': 'aurora2 30s ease-in-out infinite alternate',
        'aurora-3': 'aurora3 26s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        aurora1: {
          '0%': { transform: 'translate(-10%, -10%) scale(1)' },
          '100%': { transform: 'translate(15%, 12%) scale(1.25)' },
        },
        aurora2: {
          '0%': { transform: 'translate(10%, 15%) scale(1.2)' },
          '100%': { transform: 'translate(-12%, -8%) scale(0.95)' },
        },
        aurora3: {
          '0%': { transform: 'translate(0%, 10%) scale(1)' },
          '100%': { transform: 'translate(8%, -12%) scale(1.3)' },
        },
      },
    },
  },
  plugins: [],
}
