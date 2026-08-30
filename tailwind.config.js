/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        heritage: {
          gold: '#F7C03E',
          goldLight: '#FBE288',
          goldDark: '#DBA326',
          deepBrown: '#433515',
          darkBrown: '#6F4217',
          mutedBrown: '#7D5E2B',
          terracotta: '#AF6427',
          terracottaDark: '#8F4D18',
          warmClay: '#B77E3F',
          warmSand: '#D09D5B',
          sandLight: '#E8CA9D',
          lightBeige: '#E6D5A8',
          softGoldBeige: '#F2D095',
          cream: '#FAEED7',
          creamLight: '#FFF8EC',
          bg: '#FEFEFD',
          surface: '#FFFDF8',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Lora', 'Georgia', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'heritage': '0 4px 20px -2px rgba(67, 53, 21, 0.08), 0 2px 6px -1px rgba(67, 53, 21, 0.04)',
        'heritage-hover': '0 12px 30px -4px rgba(67, 53, 21, 0.15), 0 4px 12px -2px rgba(175, 100, 39, 0.12)',
        'gold-glow': '0 0 25px rgba(247, 192, 62, 0.35)',
        'terracotta-glow': '0 0 25px rgba(175, 100, 39, 0.35)',
      },
      borderRadius: {
        'arch': '24px 24px 8px 8px',
      }
    },
  },
  plugins: [],
}
