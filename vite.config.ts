import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {getRobotsTxt, getSitemapPaths, getSitemapXml} from './src/data/sitemaps';

function emitSeoFilesPlugin(): Plugin {
  return {
    name: 'fortera-emit-seo-files',
    apply: 'build',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: getRobotsTxt(),
      });

      for (const sitemapPath of getSitemapPaths()) {
        const xml = getSitemapXml(sitemapPath);
        if (!xml) {
          throw new Error(`Sitemap XML not found for ${sitemapPath}`);
        }
        this.emitFile({
          type: 'asset',
          fileName: sitemapPath.replace(/^\//, ''),
          source: xml,
        });
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), emitSeoFilesPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
