import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: ['class'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB',
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a'
        },
        surface: '#111827',
        card: '#243247',
        bg: '#050816',
        'bg-secondary': '#0B1120',
        accent: {
          emerald: '#10B981',
          amber: '#F59E0B',
          rose: '#EF4444',
          violet: '#7C3AED'
        }
      },
      boxShadow: {
        glow: '0 20px 80px rgba(37, 99, 235, 0.16)',
        glass: '0 30px 60px rgba(15, 23, 42, 0.24)'
      },
      borderRadius: {
        xl: '1.5rem',
        '2xl': '2rem'
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, rgba(37,99,235,0.95), rgba(79,70,229,0.85))',
        'panel-gradient': 'linear-gradient(180deg, rgba(15,23,42,0.9), rgba(15,23,42,0.75))'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;
