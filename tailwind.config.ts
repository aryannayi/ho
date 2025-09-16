import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563eb',
          foreground: '#ffffff',
        },
      },
      boxShadow: {
        card: '0 10px 25px -10px rgba(0,0,0,0.2)'
      }
    }
  },
  plugins: []
} satisfies Config
