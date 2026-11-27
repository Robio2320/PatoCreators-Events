import { defineConfig } from 'vite'

export default defineConfig({
    base: '/PatoCreators-Events/',
    build: {
        emptyOutDir: true,
        rollupOptions: {
            input: {
                main: 'index.html',
                download: 'download.html',
                tos: 'tos.html',
            },
            output: {
                entryFileNames: 'js/[name].js',
                chunkFileNames: 'js/chunks/[name].js',
                assetFileNames: (assetInfo) => {
                    if (assetInfo.name && assetInfo.name.endsWith('.css')) {
                        return 'css/[name][extname]'
                    }
                    return 'assets/[name][extname]'
                },
            },
        },
    },
})