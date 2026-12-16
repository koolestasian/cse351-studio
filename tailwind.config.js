/** Tailwind build for index.html. Output: css/app.css (rebuilt by .github/workflows/build-css.yml). */
module.exports = {
  content: ['./index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        husky: { 50: '#f5f3ff', 100: '#ede9fe', 500: '#6d28d9', 600: '#5b21b6', 700: '#4b2e83', 800: '#3b2269', 900: '#261547' }
      }
    }
  }
};
