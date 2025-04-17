import react from '@vitejs/plugin-react-swc';
import path, { resolve } from 'path';
import { fileURLToPath, URL } from 'url';
import { defineConfig } from 'vite';
import { visualizer } from 'rollup-plugin-visualizer';
import { readFileSync } from 'fs';

const packageJson = JSON.parse(readFileSync(resolve(__dirname, 'package.json'), 'utf-8'));

// https://vitejs.dev/config/
export default defineConfig({
    base: '/invdb-ui',
    plugins: [react(), visualizer()],
    define: {
        __APP_VERSION__: JSON.stringify(packageJson.version)
    },
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
        }
    },
    build: {
        manifest: true,
        rollupOptions: {
            input: {
                main: path.resolve(__dirname, 'index.html')
            }
        }
    },
    css: {
        preprocessorOptions: {
            scss: {
                additionalData: `
                @use "./src/assets/styles/variables.scss" as *;
                `
            }
        }
    }
});
