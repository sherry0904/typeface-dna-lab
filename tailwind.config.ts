import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        charcoal: '#121212',
        lime: '#CCFF00',
        snow: '#FFFFFF',
        panel: '#1a1a1a',
        guide: '#666666',
        dimgrey: '#333333',
      },
      fontFamily: {
        sans: ['"Roboto Flex"', 'Inter', 'sans-serif'],
        mono: ['"Roboto Mono"', 'monospace'],
      },
      boxShadow: {
        'lime-glow': '0 0 20px 4px rgba(204, 255, 0, 0.5)',
      },
    },
  },
  plugins: [],
} satisfies Config
