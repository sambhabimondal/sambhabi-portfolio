/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0D1117',
          soft: '#151B23',
          line: '#232B36',
        },
        paper: {
          DEFAULT: '#F6F5F1',
          soft: '#FFFFFF',
          line: '#E3E1D9',
        },
        emerald: {
          DEFAULT: '#3EB489',
          dim: '#2E8A69',
          soft: '#DFF3EA',
        },
        indigo: {
          DEFAULT: '#5B5FEF',
          dim: '#4448C4',
          soft: '#E4E4FC',
        },
        muted: {
          DEFAULT: '#8B93A1',
          light: '#6B7280',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-light': 'linear-gradient(to right, #E3E1D9 1px, transparent 1px), linear-gradient(to bottom, #E3E1D9 1px, transparent 1px)',
        'grid-dark': 'linear-gradient(to right, #1C232D 1px, transparent 1px), linear-gradient(to bottom, #1C232D 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '40px 40px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(13,17,23,0.04), 0 8px 24px -8px rgba(13,17,23,0.10)',
        'card-dark': '0 1px 2px rgba(0,0,0,0.2), 0 8px 30px -8px rgba(0,0,0,0.5)',
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        marquee: 'marquee 28s linear infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
