/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 40% 96%)',
        text: 'hsl(220 14% 28%)',
        muted: 'hsl(220 10% 50%)',
        accent: 'hsl(171 77% 48%)',
        primary: 'hsl(204 71% 53%)',
        surface: 'hsl(0 0% 100%)',
        dark: {
          bg: 'hsl(220 25% 8%)',
          surface: 'hsl(220 20% 12%)',
          text: 'hsl(220 10% 85%)',
          muted: 'hsl(220 10% 60%)',
        }
      },
      borderRadius: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px'
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px'
      },
      boxShadow: {
        'sm': '0 1px 2px 0 hsla(0,0%,0%,0.05)',
        'md': '0 4px 6px -1px hsla(0,0%,0%,0.1), 0 2px 4px -2px hsla(0,0%,0%,0.1)',
        'lg': '0 10px 15px -3px hsla(0,0%,0%,0.1), 0 4px 6px -2px hsla(0,0%,0%,0.1)'
      },
      animation: {
        'fade-in': 'fadeIn 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-up': 'slideUp 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        'pulse-green': 'pulseGreen 1s ease-in-out infinite',
        'pulse-red': 'pulseRed 1s ease-in-out infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        pulseGreen: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(34, 197, 94, 0.4)' },
          '50%': { boxShadow: '0 0 0 8px rgba(34, 197, 94, 0)' }
        },
        pulseRed: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(239, 68, 68, 0.4)' },
          '50%': { boxShadow: '0 0 0 8px rgba(239, 68, 68, 0)' }
        }
      }
    },
  },
  plugins: [],
}