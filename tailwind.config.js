/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        veka: "#ffc7d4",
        gold: "#e0c38a",
        skin: "#fdeee6",
      },
      borderRadius: {
        '3xl': '1.5rem',
        '2xl': '1rem',
      }
    },
  },
  plugins: [require('@tailwindcss/forms')],
}
