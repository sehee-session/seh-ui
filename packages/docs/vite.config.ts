import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.DOCS_BASE || '/',
  plugins: [react()],
});
