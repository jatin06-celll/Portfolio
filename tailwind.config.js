/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        board: {
          DEFAULT: '#fcfcf9',
          subtle: '#f4f4ee',
          card: '#ffffff',
          line: '#dcdcd4',
          ink: '#171717',
          muted: '#52525b',
        },
        accent: {
          DEFAULT: '#2563eb', // Dry-erase marker blue
          hover: '#1d4ed8',
          green: '#16a34a',   // Dry-erase marker green
          greenHover: '#15803d',
          sticky: '#fef9c3',  // Classic sticky note yellow
          stickyBorder: '#fde047',
        },
      },
      fontFamily: {
        hand: ['Caveat', 'cursive'],
        note: ['"Patrick Hand"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'dot-grid': 'radial-gradient(#d4d4cc 1.25px, transparent 1.25px)',
      },
      backgroundSize: {
        'dot-grid': '24px 24px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
