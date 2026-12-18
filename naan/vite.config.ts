import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

/**
 * Inlines built JS and CSS assets directly into dist/index.html on production builds,
 * producing a single self-contained HTML file that can be served from any web server or opened locally.
 */
function inlineSingleHtmlPlugin(): Plugin {
  return {
    name: 'inline-single-html',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const htmlChunk = bundle['index.html'];
      if (!htmlChunk || htmlChunk.type !== 'asset' || typeof htmlChunk.source !== 'string') {
        return;
      }

      let html = htmlChunk.source;

      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (chunk.type === 'asset' && fileName.endsWith('.css') && typeof chunk.source === 'string') {
          const escaped = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const linkRegex = new RegExp(`<link[^>]*href=["']\\.?/?${escaped}["'][^>]*>`, 'i');
          if (linkRegex.test(html)) {
            html = html.replace(linkRegex, () => `<style>${chunk.source}</style>`);
            delete bundle[fileName];
          }
        } else if (chunk.type === 'chunk' && chunk.isEntry) {
          const escaped = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const scriptRegex = new RegExp(
            `<script[^>]*src=["']\\.?/?${escaped}["'][^>]*></script>`,
            'i',
          );
          if (scriptRegex.test(html)) {
            const safeCode = chunk.code.replace(/<\/script>/gi, '<\\/script>');
            html = html.replace(
              scriptRegex,
              () => `<script type="module">${safeCode}</script>`,
            );
            delete bundle[fileName];
          }
        }
      }

      htmlChunk.source = html;
    },
  };
}

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      inlineSingleHtmlPlugin(),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      assetsInlineLimit: 100_000_000,
      cssCodeSplit: false,
      rollupOptions: {
        output: {
          inlineDynamicImports: true,
        },
      },
    },
  };
});
