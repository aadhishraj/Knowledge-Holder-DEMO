import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        stone: {
          50:  '#faf9f7',
          100: '#f3f1ed',
          200: '#e8e4dd',
          300: '#d5cfc5',
          400: '#bbb3a6',
          500: '#a09789',
          600: '#887d6f',
          700: '#6f6459',
          800: '#5a5049',
          900: '#3d352f',
          950: '#1e1a16',
        },
      },
      animation: {
        'float':     'float 8s ease-in-out infinite',
        'float-r':   'floatR 10s ease-in-out infinite',
        'pulse-dot': 'pulseDot 2s infinite',
        'blink':     'blink 0.8s step-end infinite',
        'fade-up':   'fadeUp 0.6s ease forwards',
      },
      keyframes: {
        float:    { '0%,100%': { transform: 'translateY(0) rotate(0deg)' }, '50%': { transform: 'translateY(-30px) rotate(5deg)' } },
        floatR:   { '0%,100%': { transform: 'translateY(0) rotate(0deg)' }, '50%': { transform: 'translateY(30px) rotate(-5deg)' } },
        pulseDot: { '0%,100%': { opacity: '1', transform: 'scale(1)' }, '50%': { opacity: '0.5', transform: 'scale(0.8)' } },
        blink:    { '50%': { opacity: '0' } },
        fadeUp:   { from: { opacity: '0', transform: 'translateY(20px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}
export default config
