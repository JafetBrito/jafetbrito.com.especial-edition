/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        sans:    ['"DM Sans"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        // Deep premium navy base (NOT pure black — has depth)
        base: {
          900: '#070A12',
          800: '#0A0E1A',
          700: '#0F172A',
          600: '#141B2E',
          500: '#1B2438',
        },
        // Signature accents — refined, not over-saturated
        glow: {
          cyan:   '#22D3EE',
          blue:   '#38BDF8',
          violet: '#A78BFA',
          purple: '#8B5CF6',
          coral:  '#FB7185',
          mint:   '#34D399',
        },
      },
      animation: {
        'spin-slow':  'spin 7s linear infinite',
        'float':      'float 6s ease-in-out infinite',
        'aurora':     'aurora 18s ease infinite',
        'shimmer':    'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        aurora: {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '33%':      { transform: 'translate(40px,-30px) scale(1.1)' },
          '66%':      { transform: 'translate(-30px,20px) scale(0.95)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
    },
  },
  plugins: [],
}
