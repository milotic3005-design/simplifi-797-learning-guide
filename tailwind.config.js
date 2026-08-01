/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      // Apple system stack: SF Pro (sans), New York (serif), SF Mono (mono).
      fontFamily: {
        // `font-display` is intentionally omitted — index.css owns that class
        // so it can pair the family with SF Pro Display's tracking.
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"],
        mono: ["var(--font-mono)"],
      },
    },
  },
  plugins: [],
}
