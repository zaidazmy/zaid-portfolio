import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Organic AI — warm near-black canvas, cream ink, signal-lime accent
        bg:          '#0A0B0A',
        surface:     '#101210',
        'surface-2': '#171A16',
        border:      '#242821',
        text:        '#ECEAE1',
        muted:       '#9CA091',
        faint:       '#7E8375', // lifted from #6A6E61: the old step read 3.4:1 on the
                                // dark grounds, and it carries every small uppercase
                                // label on the site. This clears 4.5:1 on all three.
        accent:      '#CDEB45', // signal lime — growth / AI
        'accent-dim':'#A7C238',
        sand:        '#E7C89B', // warm secondary
        jade:        '#3DD68C', // ties to Hira heritage
      },
      fontFamily: {
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-fraunces)', 'Georgia', 'serif'],
        body:    ['var(--font-inter)', 'system-ui', 'sans-serif'],
        label:   ['var(--font-jetbrains)', 'monospace'],
      },
      maxWidth: {
        content: '1200px',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
