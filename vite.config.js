import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const androidLock = process.env.TF_ANDROID_LOCK === '1';

export default defineConfig({
  plugins: [react()],
  envDir: androidLock ? 'android-secrets' : process.cwd(),
  envPrefix: ['VITE_'],
  define: androidLock
    ? {
        'import.meta.env.VITE_ANDROID_LOCKED': JSON.stringify('true'),
        'import.meta.env.VITE_TF_ANDROID_BUILD_TAG': JSON.stringify('__TF_ANDROID_LOCKED_RELEASE__'),
      }
    : {},
  build: androidLock
    ? {
        sourcemap: false,
        minify: 'esbuild',
        target: 'es2020',
        rollupOptions: {
          output: {
            compact: true,
          },
        },
      }
    : {},
  base: './',
  server: {
    host: '127.0.0.1',
    port: 5174,
  },
  preview: {
    host: '127.0.0.1',
    port: 4174,
  },
});
