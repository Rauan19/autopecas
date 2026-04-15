/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#ac001e',
        'primary-container': '#d90429',
        secondary: '#535f72',
        background: '#ffffff',
        surface: '#ffffff',
        'surface-container-low': '#f3f3f3',
        'surface-container-highest': '#e2e2e2',
        'on-background': '#000000',
      },
      borderRadius: {
        DEFAULT: '0px',
      },
      fontFamily: {
        headline: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
}

