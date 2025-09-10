// Tailwind uses PostCSS, a tool that transforms CSS before the browser reads it.
// Purpose: It tells PostCSS which plugins to run.
// For Tailwind, you need two plugins:
// tailwindcss – generates all Tailwind classes
// autoprefixer – adds vendor prefixes for cross-browser compatibility

module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}

// Without this file, Tailwind won’t work because PostCSS doesn’t know it needs to process the Tailwind directives (@tailwind base, @tailwind components, @tailwind utilities)