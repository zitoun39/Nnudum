import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-deep':      '#0A1128',
        'bg-panel':     '#101A3D',
        'panel-border': '#24305E',
        'core-band':    '#16214A',
        'public-band':  '#0A2540',
        'text-main':    '#EEF1F9',
        'text-muted':   '#8C96BE',
        gold:           '#E8A33D',
        'gold-glow':    '#F7C878',
        'nudum-core':   '#10658A',
        mahattati:      '#216FA0',
        jawdati:        '#2F8755',
        archivi:        '#B7840F',
        mawaridi:       '#6B4C9A',
        danger:         '#F0524A',
        ok:             '#3FCF8E',
      },
      fontFamily: {
        cairo:    ['Cairo', 'system-ui', 'sans-serif'],
        almarai:  ['Almarai', 'system-ui', 'sans-serif'],
        inter:    ['Inter', 'system-ui', 'sans-serif'],
        mono:     ['"IBM Plex Mono"', 'monospace'],
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
    },
  },
  plugins: [],
};

export default config;
