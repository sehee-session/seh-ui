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

export default defineConfig({
  plugins: [vanillaExtractPlugin(), ensureStylesheet()],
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
