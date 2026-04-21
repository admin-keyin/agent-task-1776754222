/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary-black': '#1a1a1a', // Darkest black for backgrounds
        'secondary-black': '#2a2a2a', // Slightly lighter black
        'primary-white': '#ffffff',   // Pure white
        'secondary-white': '#f0f0f0', // Off-white for text/accents
        'accent-gray': '#888888',     // Mid-gray for subtle elements
      },
    },
  },
  plugins: [],
}