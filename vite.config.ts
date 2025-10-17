// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";

// export default defineConfig({
//   plugins: [react()],
//   css: {
//     modules: {
//       localsConvention: "camelCase",
//     },
//   },
// });

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  css: {
    modules: {
      localsConvention: "camelCase",
    },
  },
  server: {
    host: true,           // Permet l'accès depuis le réseau
    port: 3000,           // Port fixe (optionnel mais recommandé)
    allowedHosts: true,   // Autorise tous les hosts comme ngrok
  },
  preview: {
    host: true,           // Pour npm run preview aussi
    port: 4173,           // Port du preview
    allowedHosts: true,
  }
});