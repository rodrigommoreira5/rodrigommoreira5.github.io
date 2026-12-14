import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import packageJson from './package.json' with { type: 'json' };

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), 'VITE_');
    const repository = process.env.GITHUB_REPOSITORY;
    const repositoryName = repository?.split('/')[1];
    const pagesBase = repositoryName?.endsWith('.github.io') ? '/' : `/${repositoryName}/`;
    const base = env.VITE_BASE_PATH || (repositoryName ? pagesBase : '/');

    if (!base.startsWith('/') || !base.endsWith('/')) {
        throw new Error('VITE_BASE_PATH must start and end with /, for example /rodrigommoreira5.github.io/.');
    }

    return {
        base,
        plugins: [
            vue(),
            vueDevTools(),
        ],
        define: {
            'import.meta.env.VITE_REPOSITORY_URL': JSON.stringify(
                env.VITE_REPOSITORY_URL ||
                    (repository ? `https://github.com/${repository}` : packageJson.repository.url),
            ),
            'import.meta.env.VITE_SOURCE_REF': JSON.stringify(env.VITE_SOURCE_REF || 'main'),
        },
        resolve: {
            alias: {
                '@': fileURLToPath(new URL('./src', import.meta.url)),
            },
        },
    }
})