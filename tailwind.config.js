/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'purple-deep': '#5B2C6F',
        purple: '#9D84B3',
        'purple-mid': '#7E5A99',
        'purple-soft': '#F4EEF9',
        'purple-soft-2': '#ECE2F3',
        ink: '#2A1E33',
        'ink-soft': '#6E6079',
        'ink-faint': '#A89BB3',
        line: '#E9E1F0',
        'wa-green': '#25D366',
        'wa-green-dark': '#1DA851',
      },
      fontFamily: {
        display: ['Sora', 'Inter', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #5B2C6F 0%, #7E5A99 55%, #9D84B3 100%)',
        'soft-gradient': 'linear-gradient(160deg, #F4EEF9 0%, #FFFFFF 60%)',
        'hero-tint': 'linear-gradient(135deg, rgba(91,44,111,0.92) 0%, rgba(126,90,153,0.65) 50%, rgba(42,30,51,0.55) 100%)',
        'hero-floor': 'linear-gradient(to top, rgba(42,30,51,0.85) 0%, rgba(42,30,51,0) 55%)',
      },
      boxShadow: {
        'brand-sm': '0 4px 16px -4px rgba(91,44,111,0.10)',
        'brand-md': '0 14px 36px -12px rgba(91,44,111,0.22)',
        'brand-lg': '0 24px 60px -18px rgba(91,44,111,0.30)',
        'brand-header': '0 6px 24px -16px rgba(91,44,111,0.25)',
      },
      borderRadius: {
        card: '20px',
        'card-lg': '28px',
      },
      transitionTimingFunction: {
        brand: 'cubic-bezier(.22,.61,.36,1)',
      },
      maxWidth: {
        container: '1200px',
      },
      letterSpacing: {
        widest2: '0.3em',
      },
    },
  },
  plugins: [],
}
