import path from "path";
import vuePlugin from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import packageJson from "./package.json" with { type: "json" };

const config = defineConfig({
    root: path.join(import.meta.dirname, "src", "renderer"),
    publicDir: "public",
    server: {
        port: 8080,
        strictPort: true,
    },
    define: {
        "import.meta.env.VITE_APP_VERSION": JSON.stringify(packageJson.version),
        open: false,
    },
    build: {
        outDir: path.join(import.meta.dirname, "build", "renderer"),
        emptyOutDir: true,
        chunkSizeWarningLimit: Infinity, // Not needed for a desktop app
    },
    plugins: [vuePlugin()],
});

export default config;
