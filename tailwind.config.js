export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta principal
        navy: {
          DEFAULT: '#0f2d56',
          mid:     '#1a4a7a',
          light:   '#e8f0f9',
        },
        gold: {
          DEFAULT: '#c9952a',
          bright:  '#e8a82e',
          light:   '#fdf3e3',
        },
        // Conservados para compatibilidad
        primary:   '#0f2d56',
        secondary: '#c9952a',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:    ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '10px',
        xl:      '16px',
        '2xl':   '24px',
      },
    },
  },
  plugins: [],
}