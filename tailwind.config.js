/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary:   '#0a0a0f',
          secondary: '#111118',
          tertiary:  '#1a1a24',
        },
        accent: {
          purple: '#7c6af7',
          violet: '#a78bfa',
          mint:   '#06d6a0',
        },
        border: {
          subtle: 'rgba(255,255,255,0.08)',
          muted:  'rgba(255,255,255,0.13)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        pulse_slow: 'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite',
        float:      'float 2.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateX(-50%) translateY(0)' },
          '50%':     { transform: 'translateX(-50%) translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
}
