import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(({ command, isSsrBuild }) => {
  const isClientBuild = command === 'build' && !isSsrBuild;

  return {
    base: isClientBuild ? './' : '/',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'rewrite-public-favicon-base',
        transformIndexHtml(html: string): string {
          if (!isClientBuild) return html;
          return html
            .replace(/href="\/logo\.png"/g, 'href="./logo.png"')
            .replace(/href="\/sitemap\.xml"/g, 'href="./sitemap.xml"');
        },
      },
    ],
    build: {
      rollupOptions: isClientBuild
        ? {
            output: {
              manualChunks(id: string) {
                if (
                  id.includes('node_modules/react') ||
                  id.includes('node_modules/react-dom') ||
                  id.includes('node_modules/react-router')
                ) {
                  return 'vendor-react';
                }
                if (id.includes('node_modules/lucide-react')) {
                  return 'vendor-icons';
                }
                if (id.includes('node_modules/qrcode')) {
                  return 'vendor-qrcode';
                }
                if (id.includes('/src/data/toolDetails')) {
                  return 'tool-details';
                }
                return undefined;
              },
            },
          }
        : undefined,
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
