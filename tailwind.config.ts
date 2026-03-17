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
        // Playful Pastel Palette
        cream: '#FDFAF5',       // Pure, warm cream base
        peach: '#FFAE9D',       // Vibrant pastel peach
        babyblue: '#A3D2FA',    // Soft baby blue
        vanilla: '#FFD966',     // Warm vanilla yellow
        mint: '#A0E8AF',        // Fresh mint green
        charcoal: '#2D2D2D',    // Soft black for text
        offwhite: '#FFFFFF',    // Highlights
      },
      fontFamily: {
        sans: ['"Roboto Flex"', 'Inter', '"Noto Sans TC"', 'sans-serif'],
        mono: ['"Roboto Mono"', 'monospace'],
      },
      boxShadow: {
        // Pastel Claymorphism Box Shadows (calculated against #FDFAF5 cream)
        'clay-panel': '12px 12px 24px #e5e0d8, -12px -12px 24px #ffffff',
        'clay-pressed': 'inset 6px 6px 12px #e5e0d8, inset -6px -6px 12px #ffffff',
        'clay-btn': '6px 6px 12px #e5e0d8, -6px -6px 12px #ffffff',
      },
      transitionTimingFunction: {
        // Custom spring/bouncy curve
        'bouncy': 'cubic-bezier(0.47, 1.64, 0.41, 0.8)',
      },
    },
  },
  plugins: [],
} satisfies Config
