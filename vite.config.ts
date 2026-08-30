import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig(() => {
    return {
        plugins: [react(), tailwindcss()],
        resolve: {
            alias: {
                "@": path.resolve(import.meta.dirname, "./src"),
                "@app": path.resolve(import.meta.dirname, "./src/app"),
                "@components": path.resolve(import.meta.dirname, "./src/components"),
                "@domains-pokemon": path.resolve(import.meta.dirname, "./src/domains/pokemon"),
                "@domains-auth": path.resolve(import.meta.dirname, "./src/domains/auth"),
                "@layouts": path.resolve(import.meta.dirname, "./src/layouts"),
                "@pages": path.resolve(import.meta.dirname, "./src/pages")
            },
        }
    }
})
