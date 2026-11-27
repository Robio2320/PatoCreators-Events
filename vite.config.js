import { defineConfig } from 'vite'

export default defineConfig({

    base: '/PatoCreators-Events/',

    build: {
        rollupOptions: {
            input: {
                main: 'index.html',
                download: 'download.html',
                tos: 'tos.html',
            },
        },
    },
})
