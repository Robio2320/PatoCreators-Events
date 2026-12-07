import { defineConfig } from 'vite'

export default defineConfig({
    base: '/PatoCreators-Events/',
    build: {
        emptyOutDir: true,
        rollupOptions: {
            input: {
                main: 'index.html',
                download: 'download/index.html',
                privacy: 'privacy/index.html',
                tos: 'tos/index.html',
                notFound: '404.html',
                easterEgg: 'bruh/index.html',
                contact: "contact/index.html",
                appid: ".well-known/microsoft-identity-association.json"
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
