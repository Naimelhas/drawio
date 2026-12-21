import { LEGACY_ELEMENTS, LEGACY_GROUPS } from './elementLibrary'
import type { ElementDef, ElementGroup, LegacyGroup } from './elementLibrary'
import { PACK_BOX, elementPack, isPackRef } from './elementPack'
import type { ElementStroke, Point } from './types'

export { LEGACY_ELEMENTS, LEGACY_GROUPS }
export type { ElementDef, ElementGroup, LegacyGroup }
export {
    elementPack,
    isPackRef,
    loadElementPack,
    subscribeElementPack,
} from './elementPack'
export type { ElementPack, PackGroup } from './elementPack'

/** The Figure tool's object shape: a plain cube standing for any of the
 *  project's Design objects (it takes one with Assign). */
export const OBJECT_REF = 'object'
const OBJECT_SHAPE: ElementDef = {
    id: OBJECT_REF,
    group: 'props',
    w: 72,
    h: 76,
    d: 'M36 4 L68 20 V56 L36 72 L4 56 V20 Z M4 20 L36 36 L68 20 M36 36 V72',
}

const legacyById = new Map(
    [...LEGACY_ELEMENTS, OBJECT_SHAPE].map((each) => [each.id, each]),
)

/** Undefined for an id the library doesn't have, or a pack drawing while
 *  the pack is loading (it draws as a box). */
export const elementById = (id: string): ElementDef | undefined =>
    isPackRef(id) ? elementPack()?.byId.get(id) : legacyById.get(id)

/** The library's elements whose name (or group's name) has the words typed,
 *  in the library's order; all of them for nothing typed. */
export function searchElements(
    elements: readonly ElementDef[],
    query: string,
    nameOf: (each: ElementDef) => string,
    groupNameOf: (group: ElementGroup) => string,
): ElementDef[] {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) return [...elements]
    return elements.filter((each) => {
        const said = `${nameOf(each)} ${groupNameOf(each.group)}`.toLowerCase()
        return words.every((word) => said.includes(word))
    })
}

/** How long a new element's longer side is, in frame units. */
export const ELEMENT_SIZE = 360

/** A new element, its middle at `at`. */
export function newElement({
    id,
    ref,
    at,
    color,
    size,
    opacity,
}: {
    id: string
    ref: string
    at: [number, number]
    color: string
    size: number
    opacity: number
}): ElementStroke {
    // A pack drawing's box is known before the pack has loaded.
    const def = isPackRef(ref) ? { w: PACK_BOX, h: PACK_BOX } : elementById(ref)
    const w = def?.w ?? 1
    const h = def?.h ?? 1
    const k = ELEMENT_SIZE / Math.max(w, h)
    const hw = (w * k) / 2
    const hh = (h * k) / 2
    return {
        id,
        t: 'element',
        ref,
        color,
        size,
        opacity,
        pts: [
            [at[0] - hw, at[1] - hh],
            [at[0] + hw, at[1] + hh],
        ],
        rot: 0,
    }
}

/** Degrees kept between -180 and 180. */
const wrap = (deg: number): number => {
    const d = (((deg + 180) % 360) + 360) % 360
    return d - 180 || 0
}

/** Turned by `deg` degrees, clockwise, about its middle. */
export const turnElement = (s: ElementStroke, deg: number): ElementStroke => ({
    ...s,
    rot: wrap((s.rot ?? 0) + deg),
})

/** Moved, resized or mirrored with the rest of a selection. Its corners are
 *  kept as if it weren't turned, so they go about its middle and a mirror
 *  turns it the other way. */
export function transformElement(
    s: ElementStroke,
    fn: (x: number, y: number) => [number, number],
): ElementStroke {
    const [a, b] = s.pts
    const cx = (a[0] + b[0]) / 2
    const cy = (a[1] + b[1]) / 2
    const [ox, oy] = fn(0, 0)
    const [xx, xy] = fn(1, 0)
    const [yx, yy] = fn(0, 1)
    // The change without its move: ax, ay along x; bx, by along y.
    const ax = xx - ox
    const ay = xy - oy
    const bx = yx - ox
    const by = yy - oy
    const hx = (b[0] - a[0]) / 2
    const hy = (b[1] - a[1]) / 2
    const [nx, ny] = fn(cx, cy)
    const dx = ax * hx + bx * hy
    const dy = ay * hx + by * hy
    const mirrored = ax * by - ay * bx < 0
    const rot = s.rot ?? 0
    return {
        ...s,
        pts: [
            [nx - dx, ny - dy],
            [nx + dx, ny + dy],
        ],
        rot: mirrored ? wrap(-rot) : rot,
    }
}

/** Where its four corners show in the frame, turned. */
export function elementCorners(s: ElementStroke): Point[] {
    const [a, b] = s.pts
    const cx = (a[0] + b[0]) / 2
    const cy = (a[1] + b[1]) / 2
    const hx = Math.abs(b[0] - a[0]) / 2
    const hy = Math.abs(b[1] - a[1]) / 2
    const r = ((s.rot ?? 0) * Math.PI) / 180
    const cos = Math.cos(r)
    const sin = Math.sin(r)
    return [
        [-hx, -hy],
        [hx, -hy],
        [hx, hy],
        [-hx, hy],
    ].map(([x, y]): Point => [cx + x * cos - y * sin, cy + x * sin + y * cos])
}

/** Whether a point is inside it, `pad` more or less. */
export function insideElement(
    s: ElementStroke,
    x: number,
    y: number,
    pad: number,
): boolean {
    const [a, b] = s.pts
    const r = (-(s.rot ?? 0) * Math.PI) / 180
    const dx = x - (a[0] + b[0]) / 2
    const dy = y - (a[1] + b[1]) / 2
    const ux = dx * Math.cos(r) - dy * Math.sin(r)
    const uy = dx * Math.sin(r) + dy * Math.cos(r)
    return (
        Math.abs(ux) <= Math.abs(b[0] - a[0]) / 2 + pad &&
        Math.abs(uy) <= Math.abs(b[1] - a[1]) / 2 + pad
    )
}

/** A stored element's own fields; null when it has no library id. */
export function normalizeElement(s: Record<string, unknown>): {
    ref: string
    rot: number
} | null {
    if (typeof s.ref !== 'string' || !s.ref) return null
    const rot = typeof s.rot === 'number' && Number.isFinite(s.rot) ? s.rot : 0
    return { ref: s.ref, rot: wrap(rot) }
}
