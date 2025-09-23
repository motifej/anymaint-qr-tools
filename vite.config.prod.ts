import { defineConfig } from "vite";
import react from '@vitejs/plugin-react';
import path from "path";

export default defineConfig({
  root: ".",
  plugins: [react()],
  server: {
    port: 4200,
    strictPort: true,
    open: '/index.local.html',
  },
  build: {
    rollupOptions: {
      input: {
        index: path.resolve(__dirname, "index.local.html"),
      },
      external: [
        'ag-grid-community',
        'ag-grid-react',
      ],
      plugins: [
        {
          name: "rename-index-local-to-index",
          // During build, rename index.local.html asset to index.html
          generateBundle(_options, bundle) {
            for (const fileName of Object.keys(bundle)) {
              if (fileName.endsWith("index.local.html")) {
                const asset = bundle[fileName] as any;
                delete bundle[fileName];
                bundle["index.html"] = { ...asset, fileName: "index.html" } as any;
                break;
              }
            }
          },
        },
      ],
    },
  },
});
