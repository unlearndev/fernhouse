import path from "node:path";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { api } from "./server/api.ts";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "fernhouse-api",
      configureServer(server) {
        server.middlewares.use(api);
      },
    },
  ],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "src") },
  },
  test: {
    include: ["tests/**/*.test.ts"],
  },
});
