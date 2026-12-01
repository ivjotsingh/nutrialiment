import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const root = resolve(__dirname);

function collectHtml(dir: string, acc: Record<string, string>) {
  for (const name of readdirSync(dir)) {
    if (
      [
        "node_modules",
        "dist",
        "public",
        "src",
        "scripts",
        ".git",
        ".github",
        "memory",
      ].includes(name)
    ) {
      continue;
    }
    const full = join(dir, name);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      collectHtml(full, acc);
    } else if (name === "index.html") {
      acc[relative(root, full)] = full;
    }
  }
}

const input: Record<string, string> = {};
collectHtml(root, input);

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 3000,
  },
  build: {
    outDir: "dist",
    sourcemap: false,
    rollupOptions: {
      input,
      output: {
        manualChunks: {
          react: ["react", "react-dom"],
          motion: ["framer-motion"],
        },
      },
    },
  },
});
