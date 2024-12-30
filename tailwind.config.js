/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'selector',
  content: ['./node_modules/primereact/**/*.{js,ts,jsx,tsx}', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        fadeOut: { '0%': { opacity: '1' }, '100%': { opacity: '0' } },
        overlayPanelEnter: {
          '0%': { transform: 'scaleY(0.8)', opacity: '0' },
          '100%': { transform: 'scaleY(1)', opacity: '1' },
        },
        overlayPanelExit: {
          '0%': { transform: 'scaleY(1)', opacity: '1' },
          '100%': { transform: 'scaleY(0.8)', opacity: '0' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.3s ease-in-out',
        fadeOut: 'fadeOut 0.3s ease-in-out',
        overlayPanelEnter: 'overlayPanelEnter 0.2s ease-out',
        overlayPanelExit: 'overlayPanelExit 0.2s ease-out',
      },
      width: {
        100: '400px',
      },
    },
  },
  plugins: [],
};
