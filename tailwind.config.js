/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        text: 'hsl(0, 0%, 98%)',
        error: 'hsl(0, 72%, 51%)',
        accent: 'hsl(142, 76%, 45%)',
        border: 'hsl(240, 8%, 18%)',
        primary: 'hsl(265, 85%, 58%)',
        success: 'hsl(142, 76%, 45%)',
        surface: 'hsl(240, 8%, 10%)',
        warning: 'hsl(38, 92%, 50%)',
        textMuted: 'hsl(240, 5%, 64%)',
        surfaceHover: 'hsl(240, 8%, 14%)',
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: 1, boxShadow: '0 0 20px hsla(265, 85%, 58%, 0.5)' },
          '50%': { opacity: 0.8, boxShadow: '0 0 40px hsla(265, 85%, 58%, 0.8)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}