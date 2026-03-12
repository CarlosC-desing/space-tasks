import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        wy: {
          bg: '#000000',
          panel: '#0b0f0b',
          grid: '#0f1f0f',
          neon: '#00ff00',
          steel: '#4b5563',
          ink: '#0a0a0a',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Roboto Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        neon: '0 0 0 1px rgba(0,255,0,0.35), 0 0 24px rgba(0,255,0,0.08)',
      },
    },
  },
  plugins: [],
} satisfies Config

