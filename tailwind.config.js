
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        montserrat: ['Inter', 'sans-serif'],
        opensans: ['Inter', 'sans-serif'],
      },
      colors: {
        canvas: '#ffffff',
        card: '#f0f4f8',
        'section-alt': '#f5f8fc',
        ink: '#1e293b',
        muted: '#64748b',
        accent: '#1a7abf',
        link: '#2563eb',
        brand: {
          blue: '#1a7abf',
          navy: '#1e293b',
        },
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.03em',
      },
    },
  },
  plugins: [],
}
