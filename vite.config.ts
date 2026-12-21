import path from 'path'
import { fileURLToPath } from 'url'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import babel from 'vite-plugin-babel'
import ReactCompiler from 'babel-plugin-react-compiler'
import tailwindcss from '@tailwindcss/vite'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
    plugins: [
        // The React Compiler: the components are written for it (no manual
        // memoising).
        babel({
            include: /\.[jt]sx?$/,
            exclude: [/node_modules/],
            babelConfig: {
                presets: [
                    [
                        '@babel/preset-typescript',
                        { isTSX: true, allExtensions: true },
                    ],
                ],
                plugins: [ReactCompiler],
            },
        }),
        react(),
        tailwindcss(),
    ],
    resolve: {
        alias: { '@': path.resolve(dirname, 'src') },
    },
    test: {
        globals: true,
        environment: 'happy-dom',
        setupFiles: './src/test/setup.ts',
    },
})
