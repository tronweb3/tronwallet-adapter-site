const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    turbopack: {
        // The pnpm workspace root (demos/), which holds node_modules/.pnpm.
        root: path.resolve(__dirname, '../..'),
        // Keep a single copy of React when the @tronweb3 packages are linked to a local
        // tronwallet-adapter build (see demos/README.md).
        resolveAlias: {
            react: './node_modules/react',
            'react-dom': './node_modules/react-dom',
        },
    },
};

module.exports = nextConfig;
