import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';

const VIRTUAL_MODULE_ID = 'virtual:component-images';
const RESOLVED_VIRTUAL_MODULE_ID = '\0' + VIRTUAL_MODULE_ID;
const SUPPORTED_IMAGE_EXTENSIONS = ['.png', '.webp', '.avif', '.jpg', '.jpeg', '.jfif', '.svg'];

function scanComponentImages(imagesDir: string): Record<string, string> {
  if (!fs.existsSync(imagesDir)) {
    return {};
  }

  const files = fs.readdirSync(imagesDir, { withFileTypes: true });
  const grouped = new Map<string, string[]>();

  for (const entry of files) {
    if (!entry.isFile()) continue;
    const ext = path.extname(entry.name).toLowerCase();
    if (!SUPPORTED_IMAGE_EXTENSIONS.includes(ext)) continue;

    const baseName = path.basename(entry.name, path.extname(entry.name)).toLowerCase();
    const list = grouped.get(baseName) || [];
    list.push(entry.name);
    grouped.set(baseName, list);
  }

  const map: Record<string, string> = {};
  for (const [baseName, candidates] of grouped.entries()) {
    candidates.sort((a, b) => {
      const idxA = SUPPORTED_IMAGE_EXTENSIONS.indexOf(path.extname(a).toLowerCase());
      const idxB = SUPPORTED_IMAGE_EXTENSIONS.indexOf(path.extname(b).toLowerCase());
      return idxA - idxB;
    });
    map[baseName] = `/images/components/${candidates[0]}`;
  }

  return map;
}

function componentImagesPlugin(): Plugin {
  const imagesDir = path.resolve(__dirname, 'public/images/components');

  return {
    name: 'pcbuildlab-component-images',
    resolveId(id) {
      if (id === VIRTUAL_MODULE_ID) {
        return RESOLVED_VIRTUAL_MODULE_ID;
      }
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_MODULE_ID) {
        const imageMap = scanComponentImages(imagesDir);
        return `export default ${JSON.stringify(imageMap)};`;
      }
    },
    configureServer(server) {
      // Asegura Content-Type correcto para archivos .jfif servidos desde public/
      server.middlewares.use((req, res, next) => {
        if (req.url && req.url.split('?')[0].toLowerCase().endsWith('.jfif')) {
          res.setHeader('Content-Type', 'image/jpeg');
        }
        next();
      });

      if (fs.existsSync(imagesDir)) {
        server.watcher.add(imagesDir);
      }

      const handleImageDirChange = (filePath: string) => {
        if (path.resolve(filePath).startsWith(imagesDir)) {
          const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_MODULE_ID);
          if (mod) {
            server.moduleGraph.invalidateModule(mod);
          }
          server.ws.send({ type: 'full-reload' });
        }
      };

      server.watcher.on('add', handleImageDirChange);
      server.watcher.on('unlink', handleImageDirChange);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), componentImagesPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
