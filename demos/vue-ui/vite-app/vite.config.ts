import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { nodePolyfills } from 'vite-plugin-node-polyfills';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        vue(),
        nodePolyfills({
            include: ['buffer'],
            globals: { Buffer: true },
        }),
    ],
    // Keep a single copy of Vue when the @tronweb3 packages are linked to a local
    // tronwallet-adapter build (see demos/README.md).
    resolve: { dedupe: ['vue'] },
    build: {
        // Set false to speed up build process, should change to `true` for production mode.
        minify: false,
        cssMinify: false,
        sourcemap: false,
        cssCodeSplit: false,
        target: 'esnext',
    },
    server: {
        host: '127.0.0.1',
        port: 5003,
    },
});
