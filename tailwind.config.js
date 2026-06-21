/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Palette « fond noir, épuré, pro »
        ink: '#0a0a0c',       // fond
        panel: '#141419',     // cartes
        panel2: '#1c1c24',    // surfaces internes / options
        line: '#2a2a34',      // bordures discrètes
        // Accent vif (actions + réussites)
        accent: {
          DEFAULT: '#34d399',
          soft: '#0f3d2e',
          glow: 'rgba(52,211,153,0.45)',
        },
        // Rouge doux non agressif (erreurs)
        danger: {
          DEFAULT: '#fb7185',
          soft: '#3a1620',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        pop: {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.06)' },
          '100%': { transform: 'scale(1)' },
        },
        shake: {
          '0%,100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '75%': { transform: 'translateX(5px)' },
        },
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        pop: 'pop .35s ease',
        shake: 'shake .35s ease',
        'fade-up': 'fade-up .3s ease both',
      },
    },
  },
  plugins: [],
}
