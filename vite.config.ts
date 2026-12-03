import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';

function copyStaticPortfolioAssets(): Plugin {
  const dirsToCopy = ['Internship', 'Online course cer', 'Extra certi', 'assets/images'];
  const filesToCopy = ['MW.pdf', 'm photo high quality.jpeg'];

  return {
    name: 'copy-portfolio-static-assets',
    closeBundle() {
      const root = process.cwd();
      const dist = path.resolve(root, 'dist');
      for (const rel of dirsToCopy) {
        const src = path.resolve(root, rel);
        const dest = path.resolve(dist, rel);
        if (fs.existsSync(src)) {
          fs.mkdirSync(path.dirname(dest), { recursive: true });
          fs.cpSync(src, dest, { recursive: true });
        }
      }
      for (const rel of filesToCopy) {
        const src = path.resolve(root, rel);
        const dest = path.resolve(dist, rel);
        if (fs.existsSync(src)) {
          fs.mkdirSync(path.dirname(dest), { recursive: true });
          fs.copyFileSync(src, dest);
        }
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), copyStaticPortfolioAssets()],
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('three') || id.includes('@react-three')) {
              return 'three-vendor';
            }
            if (id.includes('gsap') || id.includes('lucide-react')) {
              return 'motion-vendor';
            }
            return 'vendor';
          }
        },
      },
    },
  },
});
