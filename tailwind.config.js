/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Londo Signature Blue
        primary: {
          50: '#f0f7ff',
          100: '#e0efff',
          500: '#0d9dff', // Brand Core
          600: '#0077cc', 
          900: '#003d6f',
        },
        // Premium Slate Grays
        secondary: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          800: '#1E293B',
          900: '#0F172A', // Dark Mode / Text Core
        },
        accent: {
          orange: '#f59e0b',
          indigo: '#6366f1',
        }
      },
      fontFamily: {
        // Using Inter for that tech-minimalist look
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'route-flow': {
          '0%': { transform: 'translateX(-110%)' },
          '100%': { transform: 'translateX(110%)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      animation: {
        'route-flow': 'route-flow 3s infinite cubic-bezier(0.4, 0, 0.6, 1)',
        'fade-in-up': 'fade-in-up 0.5s ease-out forwards',
      },
    },
  },
  plugins: [],
}