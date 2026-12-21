import { useSyncExternalStore } from 'react'

import {
    elementPack,
    loadElementPack,
    subscribeElementPack,
    type ElementPack,
} from '../model/elements'

/* The pack's translated names: 1,000 `t()` calls, loaded with the pack so
 * they're kept out of the app's first load. */
type PackNames = typeof import('./elementPackNames')

let names: PackNames | null = null
let loading: Promise<PackNames> | null = null
const listeners = new Set<() => void>()

function loadPackNames(): Promise<PackNames> {
    loading ??= import('./elementPackNames')
        .then((module) => {
            names = module
            for (const listener of listeners) listener()
            return module
        })
        .catch((error: unknown) => {
            loading = null
            throw error
        })
    return loading
}

// However the pack came to load (Elements opened, or a drawing that has one
// of its drawings), its names follow.
subscribeElementPack(() => {
    void loadPackNames().catch(() => {})
})

const subscribeNames = (fn: () => void) => {
    listeners.add(fn)
    return () => {
        listeners.delete(fn)
    }
}

/** The pack's names once loaded, null until then (English shows meanwhile). */
export const usePackNames = (): PackNames | null =>
    useSyncExternalStore(subscribeNames, () => names)

/** The pack once loaded, null until then. */
export const useElementPack = (): ElementPack | null =>
    useSyncExternalStore(subscribeElementPack, elementPack)

let library: Promise<ElementPack | null> | null = null

/** The pack with its names, for `use()`: the same promise until it's
 *  there. Null when it couldn't be loaded; the next call tries again. */
export function loadElementLibrary(): Promise<ElementPack | null> {
    library ??= Promise.all([loadElementPack(), loadPackNames()]).then(
        ([pack]) => pack,
        () => {
            library = null
            return null
        },
    )
    return library
}
