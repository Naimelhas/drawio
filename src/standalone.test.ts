import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { builtinModules } from 'node:module'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

// Drawio builds by itself: everything it uses is in this folder or a
// package it lists, and nothing reaches back into the app it came from.

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (file: string) => readFileSync(join(ROOT, file), 'utf8')
const pkg = JSON.parse(read('package.json')) as {
    name: string
    license: string
    scripts: Record<string, string>
    dependencies: Record<string, string>
    devDependencies: Record<string, string>
}
const LISTED = new Set([
    ...Object.keys(pkg.dependencies),
    ...Object.keys(pkg.devDependencies),
])

function filesIn(dir: string): string[] {
    return readdirSync(join(ROOT, dir)).flatMap((name) => {
        const file = join(dir, name)
        return statSync(join(ROOT, file)).isDirectory()
            ? filesIn(file)
            : [file]
    })
}

// This check's own patterns aside.
const THIS = join('src', 'standalone.test.ts')
const CODE = [
    ...filesIn('src').filter(
        (file) => /\.(ts|tsx)$/.test(file) && file !== THIS,
    ),
    'vite.config.ts',
]
const STYLES = filesIn('src').filter((file) => file.endsWith('.css'))

/** What a file imports: `from '…'`, `import '…'` and `import('…')`. */
function importsOf(file: string): string[] {
    const source = read(file)
    const found = [
        ...source.matchAll(/\bfrom\s+['"]([^'"]+)['"]/g),
        ...source.matchAll(/^\s*import\s+['"]([^'"]+)['"]/gm),
        ...source.matchAll(/\bimport\(\s*['"]([^'"]+)['"]\s*\)/g),
        ...source.matchAll(/^@import\s+['"]([^'"]+)['"]/gm),
    ]
    return found.map((match) => match[1])
}

/** The package a bare import comes from (`@scope/name` or `name`). */
const packageOf = (spec: string) =>
    spec
        .split('/')
        .slice(0, spec.startsWith('@') ? 2 : 1)
        .join('/')

const NODE = new Set(builtinModules)
const isNode = (spec: string) =>
    spec.startsWith('node:') || NODE.has(packageOf(spec))

const ENDINGS = ['', '.ts', '.tsx', '/index.ts', '/index.tsx']
const resolves = (path: string) =>
    ENDINGS.some(
        (ending) =>
            existsSync(path + ending) && statSync(path + ending).isFile(),
    )

/** Where a local import points, or null for a package. */
function localPath(file: string, spec: string): string | null {
    if (spec.startsWith('@/')) return join(ROOT, 'src', spec.slice(2))
    if (spec.startsWith('.')) return resolve(ROOT, dirname(file), spec)
    return null
}

const inside = (path: string) => {
    const from = relative(ROOT, path)
    return from !== '' && !from.startsWith('..') && !from.startsWith(sep)
}

describe('Drawio on its own', () => {
    it('finds its code to check', () => {
        expect(CODE).toContain(join('src', 'App.tsx'))
        expect(CODE).toContain(join('src', 'main.tsx'))
        expect(STYLES).toContain(join('src', 'index.css'))
    })

    it('imports only its own files, inside this folder', () => {
        const outside: string[] = []
        const missing: string[] = []
        for (const file of [...CODE, ...STYLES])
            for (const spec of importsOf(file)) {
                const path = localPath(file, spec)
                if (path === null) continue
                if (!inside(path)) outside.push(`${file}: ${spec}`)
                else if (!resolves(path)) missing.push(`${file}: ${spec}`)
            }
        expect(outside).toEqual([])
        expect(missing).toEqual([])
    })

    it('lists every package it imports in its package.json', () => {
        const unlisted = new Set<string>()
        for (const file of [...CODE, ...STYLES])
            for (const spec of importsOf(file)) {
                if (localPath(file, spec) !== null || isNode(spec)) continue
                if (!LISTED.has(packageOf(spec)))
                    unlisted.add(`${file}: ${spec}`)
            }
        expect([...unlisted]).toEqual([])
    })

    it('has nothing of the app it came from', () => {
        expect(LISTED.has('@pzaz/chat-ui')).toBe(false)
        for (const name of LISTED) expect(name).not.toMatch(/^@pzaz\//)
        for (const version of Object.values({
            ...pkg.dependencies,
            ...pkg.devDependencies,
        }))
            expect(version).not.toMatch(/^(file|link|workspace):/)

        const APP_PATHS =
            /(frontend|backend|packages)\/(src|chat-ui|[a-z_]+\/)|@pzaz\//
        for (const file of [
            ...CODE,
            ...STYLES,
            'index.html',
            'tsconfig.json',
            'package.json',
        ])
            expect(`${file}: ${read(file)}`).not.toMatch(APP_PATHS)
    })

    it('keeps its config inside the folder', () => {
        const tsconfig = JSON.parse(read('tsconfig.json')) as {
            extends?: string
            include: string[]
            compilerOptions: { paths: Record<string, string[]> }
        }
        expect(tsconfig.extends).toBeUndefined()
        expect(tsconfig.compilerOptions.paths).toEqual({ '@/*': ['./src/*'] })
        for (const path of tsconfig.include)
            expect(inside(resolve(ROOT, path))).toBe(true)
        expect(read('vite.config.ts')).not.toMatch(/['"]\.\.\//)
        expect(read('index.html')).toContain('src="/src/main.tsx"')
    })

    it('runs, builds and tests with its own scripts', () => {
        expect(pkg.name).toBe('drawio')
        expect(pkg.scripts).toMatchObject({
            dev: 'vite',
            build: 'tsc --noEmit && vite build',
            preview: 'vite preview',
            test: 'vitest run',
        })
        for (const tool of ['vite', 'typescript', 'vitest', '@types/node'])
            expect(LISTED.has(tool)).toBe(true)
        expect(read('.gitignore')).toMatch(/^node_modules$/m)
        expect(read('.gitignore')).toMatch(/^dist$/m)
    })

    it('is MIT licensed', () => {
        const licence = read('LICENSE')
        expect(licence).toMatch(/^MIT License/)
        expect(licence).toContain('Copyright (c) 2026 The Drawio authors')
        expect(licence).toContain('THE SOFTWARE IS PROVIDED "AS IS"')
        expect(pkg.license).toBe('MIT')
    })

    it('says how to run, build and publish it', () => {
        const readme = read('README.md')
        expect(readme).toMatch(/^# Drawio/)
        for (const heading of ['Run it', 'Build it', 'Publish it', 'Licence'])
            expect(readme).toContain(`## ${heading}`)
        for (const command of [
            'npm install',
            'npm run dev',
            'npm run build',
            'git push',
        ])
            expect(readme).toContain(command)
        expect(readme).toContain('[LICENSE](LICENSE)')
        expect(readme).not.toMatch(/pzaz\.|pzaz app/i)
    })
})
