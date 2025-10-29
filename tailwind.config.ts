import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f2f7ff',
          100: '#e6efff',
          200: '#c2d9ff',
          300: '#9ec3ff',
          400: '#5897ff',
          500: '#1f73ff',
          600: '#1556cc',
          700: '#0f3d99',
          800: '#0a2966',
          900: '#061633'
        }
      },
      boxShadow: {
        card: '0 10px 25px -10px rgba(0,0,0,0.15)'
      }
    }
  },
  plugins: []
}

export default config

