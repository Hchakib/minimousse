/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",   // ← couvre tous tes .tsx
  ],
  theme: { extend: {} },
  plugins: [],
  safelist: [
    // on s’assure que ces classes “arbitrary” de ton carrousel existent en prod
    "!w-[420px]",
    "rounded-[28px]",
    "shadow-[0_28px_80px_rgba(2,8,23,.25)]",
    "p-[3px]",
  ],
};
