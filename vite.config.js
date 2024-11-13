import react from '@vitejs/plugin-react-swc';
import path from 'path';
import { fileURLToPath, URL } from 'url';
import { defineConfig } from 'vite';
import { visualizer } from 'rollup-plugin-visualizer';
// https://vitejs.dev/config/
export default defineConfig({
    base: '/invdb-ui',
    plugins: [react(), visualizer()],
    define: {
        VITE_INVDB_MS_API_URL: process.env.VITE_INVDB_MS_API_URL,
    },
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
        }
    },
    build: {
        sourcemap: true,
        manifest: true,
        rollupOptions: {
            input: {
                main: path.resolve(__dirname, 'index.html')
            }
        }
    }
});
