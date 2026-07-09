/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ipl-blue': '#0a1128',
        'ipl-gold': '#d4af37',
        'ipl-orange': '#ff5722',
        'ipl-dark': '#050a15',
        'csk-yellow': '#F9CD05',
        'mi-blue': '#004BA0',
        'rcb-red': '#EC1C24',
        'kkr-purple': '#2E0854',
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],
        'heading': ['Outfit', 'sans-serif'],
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '50%': { transform: 'translateX(5px)' },
          '75%': { transform: 'translateX(-5px)' },
        }
      },
      animation: {
        'shake': 'shake 0.4s ease-in-out',
      }
    },
  },
  plugins: [],
}
