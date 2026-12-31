import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import monkey, { npmCdn } from 'vite-plugin-monkey';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    monkey({
      entry: 'src/main.ts',
      userscript: {
        namespace: 'npm/vite-plugin-monkey',
        match: ['*://www.openstreetmap.org/*'],
      },
      externalGlobals: {
        vue: npmCdn.jsdelivr({ name: 'Vue', path: 'dist/vue.global.prod.js' }),
      },
    }),
  ],
});
