/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      maskImage: {
        'fade-right' : 'linear-gradient(to right, transparent, black 75%)',
      },
      fontFamily: {
        poppins : ["Poppins", "sans-serif"]
      }
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.mask-fade-right': {
          'mask-image': 'linear-gradient(to right, transparent, black 75%)',
          '-weblit-mask-image': 'linear-gradient(to right, transparent, black 75%)',
        },
      });
    }
  ],
}

