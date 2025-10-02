import { defineConfig } from "vite";
import react from '@vitejs/plugin-react';
import path from "path";

export default defineConfig({
  root: ".",
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    }
  },
  server: {
    port: 4200,
    strictPort: true,
    open: '/index.local.html',
  },
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      input: {
        index: path.resolve(__dirname, "index.local.html"),
      },
      external: [
        'ag-grid-community',
        'ag-grid-react',
      ],
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom')) {
              return 'vendor-react';
            }
            if (id.includes('ag-grid')) {
              return 'vendor-grid';
            }
            if (id.includes('crypto-js')) {
              return 'vendor-crypto';
            }
            if (id.includes('xlsx')) {
              return 'vendor-excel';
            }

          }

          if (id.includes('/src/components/')) {
            return 'components';
          }

          if (id.includes('/src/pages/')) {
            return 'pages';
          }
        },

        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
      },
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
