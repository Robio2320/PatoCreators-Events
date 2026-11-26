import { defineConfig } from 'vite'

export default defineConfig({
    // Cambia esto por el nombre exacto de tu repositorio en GitHub
    base: '/PatoCreators-Events/',

    // Como tienes varias páginas HTML (download.html, tos.html), inclúyelas aquí:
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
