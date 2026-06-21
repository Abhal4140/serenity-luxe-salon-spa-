/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#FEFAF4',
        cream: '#F5EFE6',
        beige: '#E8DCCF',
        taupe: '#9C8B7A',
        champagne: '#C9A96E',
        gold: '#B8860B',
        'gold-light': '#D4AF6A',
        sage: '#8FAF8A',
        'sage-light': '#B5CEB0',
        wood: '#A07855',
        charcoal: '#3D3530',
        'warm-white': '#FDFBF7',
      },
      fontFamily: {
        heading: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      fontSize: {
        'display': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-sm': ['3rem', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
      },
      boxShadow: {
        'luxury': '0 4px 30px rgba(160, 120, 85, 0.12)',
        'luxury-hover': '0 12px 50px rgba(160, 120, 85, 0.22)',
        'card': '0 2px 20px rgba(60, 50, 40, 0.08)',
        'card-hover': '0 8px 40px rgba(60, 50, 40, 0.15)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '28': '7rem',
        '36': '9rem',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'fade-in': 'fadeIn 0.8s ease forwards',
        'slide-up': 'slideUp 0.7s ease forwards',
        'ken-burns': 'kenBurns 20s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        kenBurns: {
          '0%': { transform: 'scale(1) translate(0, 0)' },
          '100%': { transform: 'scale(1.08) translate(-1%, -1%)' },
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A96E 0%, #D4AF6A 50%, #B8860B 100%)',
        'cream-gradient': 'linear-gradient(180deg, #FEFAF4 0%, #F5EFE6 100%)',
        'luxury-gradient': 'linear-gradient(135deg, #F5EFE6 0%, #E8DCCF 50%, #FEFAF4 100%)',
      },
    },
  },
  plugins: [],
}
