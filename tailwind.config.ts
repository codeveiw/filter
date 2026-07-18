/** @type {import('tailwindcss').Config} */
export default {
  // Enable class-based dark mode (toggled by adding 'dark' class to <html>)
  darkMode: 'class',

  // Only scan files in src/ to keep build lean
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],

  theme: {
    extend: {
      // ─── Color System ───────────────────────────────────────────────────
      colors: {
        primary: {
          50:  '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',  // Main primary
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        success: {
          50:  '#f0fdf4',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
        },
        warning: {
          50:  '#fff7ed',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
        },
        danger: {
          50:  '#fef2f2',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
        },
        // App surface colors
        surface: {
          light: '#f8fafc',
          dark:  '#0f172a',
        },
        card: {
          light: '#ffffff',
          dark:  '#1e293b',
        },
      },

      // ─── Typography ─────────────────────────────────────────────────────
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },

      // ─── Spacing & Sizing ───────────────────────────────────────────────
      spacing: {
        // Bottom nav height — used across layouts
        'nav': '4.5rem',
        // Large button height
        '13': '3.25rem',
        // Safe area for Capacitor/Android notch
        'safe-top': 'env(safe-area-inset-top)',
        'safe-bottom': 'env(safe-area-inset-bottom)',
      },

      // ─── Shadows ────────────────────────────────────────────────────────
      boxShadow: {
        'card':    '0 1px 3px 0 rgb(0 0 0 / 0.08), 0 1px 2px -1px rgb(0 0 0 / 0.08)',
        'card-lg': '0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.08)',
        'float':   '0 8px 30px rgb(0 0 0 / 0.12)',
        'nav':     '0 -1px 0 0 rgb(0 0 0 / 0.06)',
      },

      // ─── Border Radius ──────────────────────────────────────────────────
      borderRadius: {
        'xl':  '0.875rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },

      // ─── Animations ─────────────────────────────────────────────────────
      keyframes: {
        'slide-up': {
          '0%':   { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)',    opacity: '1' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%':   { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)',    opacity: '1' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.7' },
        },
      },
      animation: {
        'slide-up':   'slide-up 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'fade-in':    'fade-in 0.2s ease-out',
        'scale-in':   'scale-in 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
