import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import { defineConfig, type Plugin } from 'vite';

const ensureStylesheet = (): Plugin => ({
  name: 'ensure-stylesheet',
  generateBundle(_, bundle) {
    if (!bundle['styles.css']) {
      this.emitFile({ type: 'asset', fileName: 'styles.css', source: '' });
    }
  },
});

const emitGlobalStylesheet = (): Plugin => {
  const path = fileURLToPath(
    new URL('./src/styles/global.css', import.meta.url),
  );

  return {
    name: 'emit-global-stylesheet',
    buildStart() {
      this.addWatchFile(path);
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'global.css',
        source: readFileSync(path, 'utf8'),
      });
    },
  };
};

export default defineConfig({
  plugins: [vanillaExtractPlugin(), ensureStylesheet(), emitGlobalStylesheet()],
  build: {
    lib: { entry: 'src/index.ts', formats: ['es'], cssFileName: 'styles' },
    sourcemap: true,
    minify: false,
    rolldownOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^@seh-ui\//],
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
      },
    },
  },
});
