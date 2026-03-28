/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        keep: {
          bg: '#202124',      // The main dark background
          card: '#2d2e30',    // The standard note card background
          border: '#5f6368',  // The subtle borders
        },
        // The exact solid colors from your theme picker screenshot
        note: {
          red: '#5c2b29',
          orange: '#614a19',
          yellow: '#635d19',
          green: '#345920',
          teal: '#16504b',
          blue: '#2d555e',
          darkblue: '#1e3a5f',
          purple: '#42275e',
          pink: '#5b2245',
          brown: '#442f19',
          gray: '#3c3f43',
        }
      },
      backgroundImage: {
        // The SVG themes from the bottom row of your screenshot
        'theme-grocery': "url('/src/assets/themes/grocery.svg')",
        'theme-food': "url('/src/assets/themes/food.svg')",       // The fork
        'theme-music': "url('/src/assets/themes/music.svg')",
        'theme-recipe': "url('/src/assets/themes/recipe.svg')",
        'theme-notes': "url('/src/assets/themes/notes.svg')",
        'theme-places': "url('/src/assets/themes/places.svg')",    // The trees
        'theme-travel': "url('/src/assets/themes/travel.svg')",    // The umbrella
        'theme-video': "url('/src/assets/themes/video.svg')",      // The film strip
        'theme-celebration': "url('/src/assets/themes/celebration.svg')",
      }
    },
  },
  plugins: [],
}