import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:          '#0C0C0C',
        surface:     '#141414',
        'surface-2': '#1C1C1C',
        border:      '#262626',
        text:        '#E8E0D0',
        muted:       '#5C5C5C',
        accent:      '#E8B84B',
      },
      fontFamily: {
        display: ['var(--font-bebas)'],
        heading: ['var(--font-playfair)'],
        body:    ['var(--font-dm-mono)'],
        label:   ['var(--font-space-mono)'],
      },
    }
  },
  plugins: [],
}
export default config
