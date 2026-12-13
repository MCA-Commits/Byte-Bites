import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL("./index.html", import.meta.url)),
        menu: fileURLToPath(new URL("./menu.html", import.meta.url)),
        login: fileURLToPath(new URL("./login.html", import.meta.url)),
        register: fileURLToPath(new URL("./register.html", import.meta.url))
      }
    }
  }
});
