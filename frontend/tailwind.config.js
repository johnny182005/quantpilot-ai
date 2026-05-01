/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  safelist: [
    'bg-accent-green', 'bg-accent-red', 'bg-accent-yellow', 'bg-accent-blue', 'bg-accent-purple',
    'text-accent-green', 'text-accent-red', 'text-accent-yellow', 'text-accent-blue', 'text-accent-purple',
    'bg-accent-green/10', 'bg-accent-red/10', 'bg-accent-yellow/10',
    'border-accent-green/20', 'border-accent-red/20', 'border-accent-yellow/20',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        surface: {
          DEFAULT: '#0f1117',
          100: '#141620',
          200: '#1a1d2e',
          300: '#22263a',
        },
        accent: {
          green: '#00e676',
          red: '#ff1744',
          yellow: '#ffc400',
          blue: '#448aff',
          purple: '#7c4dff',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'shimmer': 'shimmer 1.5s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 230, 118, 0.15)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 230, 118, 0.3)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
