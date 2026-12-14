import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    // Keep a single copy of React when the @tronweb3 packages are linked to a local
    // tronwallet-adapter build (see demos/README.md).
    resolve: { dedupe: ['react', 'react-dom'] },
    define: {
        global: 'window',
    },
    build: {
        // Set false to speed up build process, should change to `true` for production mode.
        minify: false,
        cssMinify: false,
        sourcemap: false,
        cssCodeSplit: false,
        target: 'esnext',
    },
    server: {
        host: '0.0.0.0',
        port: 5003,
    },
});
