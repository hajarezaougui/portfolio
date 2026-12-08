export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'], display: ['"Instrument Serif"', 'Georgia', 'serif'] },
    colors: { ink: '#0a1020', panel: '#111a2e', line: '#22304d', accent: '#5b8def', soft: '#a9b6cf' },
  } },
  plugins: [],
}
