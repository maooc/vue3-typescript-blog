export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2D5A4A',
        secondary: '#4A7C6B',
        accent: '#8FBC8F',
        background: '#F8FAF9',
        'background-dark': '#0F172A',
        card: '#FFFFFF',
        'card-dark': '#1E293B',
        'text-primary': '#1A1A1A',
        'text-primary-dark': '#F1F5F9',
        'text-secondary': '#6B7280',
        'text-secondary-dark': '#94A3B8',
        border: '#E5E7EB',
        'border-dark': '#334155',
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'sans-serif'],
        serif: ['Georgia', 'serif'],
        mono: ['Consolas', 'Monaco', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
