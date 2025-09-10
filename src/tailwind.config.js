// This is Tailwind’s main configuration file. It tells Tailwind:
// Which files to scan for class names (content)
// Tailwind generates CSS only for the classes you actually use.

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Look at all JS/JSX/TS/TSX files in src/ to see which Tailwind classes are being used.
  ],
  theme: { // extend default colors, fonts, spacing, etc
  extend: {
    colors: {
      brandBlue: "#1DA1F2", // use bg-brandBlue in your JSX
    }
  }
},
  plugins: [], // Tailwind supports plugins for forms, typography, custom utilities, etc
}
