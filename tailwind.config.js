/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#0a0b0d', 900: '#0f1114', 850: '#131519', 800: '#171a1f', 700: '#1f2329', 600: '#2a2f37' },
        line: 'rgba(255,255,255,0.08)',
        signal: { DEFAULT: 'rgb(var(--signal) / <alpha-value>)', dim: 'rgb(var(--signal-dim) / <alpha-value>)' },
        volt: { DEFAULT: 'rgb(var(--volt) / <alpha-value>)', dim: 'rgb(var(--volt-dim) / <alpha-value>)' },
        spark: { DEFAULT: 'rgb(var(--spark) / <alpha-value>)' },
        lime: { DEFAULT: 'rgb(var(--lime) / <alpha-value>)' },
        amber: { DEFAULT: 'rgb(var(--amber) / <alpha-value>)' },
        mute: '#8d929c',
        fog: '#d5d8de',
      },
      fontFamily: {
        display: ['"Inter Variable"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', '"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: { tightest: '-0.035em' },
      maxWidth: { site: '1240px' },
    },
  },
  plugins: [],
};
