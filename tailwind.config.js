/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-main': 'var(--color-bg-main)',
        'text-main': 'var(--color-text-main)',
        'text-muted': 'var(--color-text-muted)',
        'primary': 'var(--color-primary)',
        'secondary': 'var(--color-secondary)',
        'accent': 'var(--color-accent)',
        'border-main': 'var(--color-border)',
        'card-bg': 'var(--color-card-bg)',
        'glass': 'var(--color-glass)',
        'glass-border': 'var(--color-glass-border)',

        // Legacy/Direct mappings for specific use cases
        'cosmic-plum': '#6B2E6F',
        'saturn-violet': '#8E4EC6',
        'midnight-indigo': '#120A1F',
        'dusty-lavender': '#C9A7E2',
        'soft-nebula': '#E3A6D8',
        'starlight-silver': '#D6D3E0',
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
