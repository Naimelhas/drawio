/* The element pack: 1,000 whiteboard drawings in 21 groups, made from the
 * SVG pack by `scripts/elements/build-element-pack.mjs` into one JSON file.
 * It's loaded only when it's needed (Elements opened, or a drawing has one
 * of them), so the rest of the app doesn't wait for it. */
import type { ElementDef } from './elementLibrary'

/** Every drawing in the pack is drawn in a box this big. */
export const PACK_BOX = 48

export interface PackGroup {
    id: string
    /** Its English name, from the pack's index. */
    name: string
}

export interface ElementPack {
    groups: readonly PackGroup[]
    elements: readonly ElementDef[]
    byId: ReadonlyMap<string, ElementDef>
}

/** Whether a drawing's element comes from the pack. */
export const isPackRef = (ref: string): boolean => ref.startsWith('pack:')

let pack: ElementPack | null = null
let loading: Promise<ElementPack> | null = null
const listeners = new Set<() => void>()

/** The pack once it's loaded, null until then. */
export const elementPack = (): ElementPack | null => pack

/** Loads the pack once; every call gets the same load. One that fails can
 *  be tried again. */
export function loadElementPack(): Promise<ElementPack> {
    loading ??= import('./element-pack/elements.json')
        .then(({ default: data }) => {
            const elements = data.elements.map(
                (each): ElementDef => ({
                    ...each,
                    w: PACK_BOX,
                    h: PACK_BOX,
                }),
            )
            pack = {
                groups: data.groups,
                elements,
                byId: new Map(elements.map((each) => [each.id, each])),
            }
            for (const listener of listeners) listener()
            return pack
        })
        .catch((error: unknown) => {
            loading = null
            throw error
        })
    return loading
}

/** Called once the pack has loaded. */
export function subscribeElementPack(fn: () => void): () => void {
    listeners.add(fn)
    return () => {
        listeners.delete(fn)
    }
}
