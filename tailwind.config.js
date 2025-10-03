/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neutral-01': '#FEFEFE',
        'neutral-02': '#F3F5F7',
        'neutral-03': '#E8ECEF',
        'neutral-04': '#6C7275',
        'neutral-05': '#343839',
        'neutral-06': '#232627',
        'neutral-07': '#141718',
        'yellow-01': '#FFAB00',
        'black-900': '#121212',
        'blue-secondary': '#377DFF'

      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'poppins': ['Poppins', 'sans-serif'],
        'space-grotesk': ['Space Grotesk', 'sans-serif'],
        
      },
    },
  },
  plugins: [],
}

