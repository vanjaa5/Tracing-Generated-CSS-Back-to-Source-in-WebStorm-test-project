import { defineConfig } from 'vite'

export default defineConfig({
    css: {
        devSourcemap: true,
        preprocessorOptions: {
            scss: {
                sourceMap: true,
            }
        }
    },
    build: {
        sourcemap: 'inline',
    }
})