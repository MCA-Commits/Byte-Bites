import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

export default {
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        menu: fileURLToPath(new URL("./menu.html", import.meta.url))
      }
    }
  }
};
