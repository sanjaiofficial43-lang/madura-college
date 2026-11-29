/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#002147',
          dark: '#071527',
          deep: '#051b35',
          light: '#0a2e5c',
          surface: '#f0f4f9',
        },
        gold: {
          DEFAULT: '#ff9900',
          hover: '#e68a00',
          dark: '#d97706',
          light: '#fff4e5',
        },
        crimson: {
          DEFAULT: '#c0392b',
          light: '#fee2e2',
        },
        surface: {
          DEFAULT: '#ffffff',
          alt: '#f8f9fa',
          muted: '#f1f5f9',
          border: '#e2e8f0',
        }
      },
      fontFamily: {
        serif: ['Merriweather', 'Georgia', 'Cambria', 'serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'card': '0 2px 12px -2px rgba(0, 33, 71, 0.08), 0 1px 4px -1px rgba(0, 33, 71, 0.04)',
        'card-hover': '0 10px 25px -3px rgba(0, 33, 71, 0.12), 0 4px 6px -2px rgba(0, 33, 71, 0.04)',
        'hero': '0 20px 40px -15px rgba(0, 33, 71, 0.25)',
      }
    },
  },
  plugins: [],
}
