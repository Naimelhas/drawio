import type {
    Aspect,
    DrawToolId,
    Layer,
    Nav,
    Panel,
    Point,
    Sequence,
    Shot,
    Stroke,
    ToolId,
    ToolState,
} from './types'
import { readTextStyle } from './textStyle'
import { normalizeAssign } from './assign'
import { normalizeElement, transformElement } from './elements'
import { normalizeFigure, transformFigure } from './figureRig'

export const APP_ID = 'pzaz-shot-designer' as const
export const VERSION = 1 as const

/** The frame's long side. */
export const LONG_SIDE = 1920
const DEFAULT_ASPECT = '16:9'

/** A new panel's layers, bottom to top; the editor passes them translated. */
export const LAYER_NAMES = ['Layer 1']

export const uid = (): string =>
    Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)
export const clamp = (v: number, a: number, b: number): number =>
    Math.max(a, Math.min(b, v))

/** "W:H" as a number; null when it isn't a ratio. */
function aspectRatio(aspect: unknown): number | null {
    if (typeof aspect !== 'string') return null
    const match = /^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)$/.exec(aspect.trim())
    if (!match) return null
    const ratio = Number(match[1]) / Number(match[2])
    return Number.isFinite(ratio) && ratio > 0 ? ratio : null
}

/** The frame's size in its own units, for any "W:H" (16:9 when it's none). */
export function frameSize(aspect: Aspect): { w: number; h: number } {
    const r = aspectRatio(aspect) ?? 16 / 9
    return r >= 1
        ? { w: LONG_SIDE, h: Math.max(1, Math.round(LONG_SIDE / r)) }
        : { w: Math.max(1, Math.round(LONG_SIDE * r)), h: LONG_SIDE }
}

export function newLayer(name: string, opacity = 1): Layer {
    return {
        id: uid(),
        name,
        visible: true,
        locked: false,
        opacity,
        strokes: [],
    }
}

/** A blank panel, with these layers. */
export function newPanel(names = LAYER_NAMES): Panel {
    return { id: uid(), layers: names.map((name) => newLayer(name)) }
}

export function newShot(number: string, names = LAYER_NAMES): Shot {
    return { id: uid(), number, panels: [newPanel(names)] }
}

export function newSequence(
    aspect: Aspect = DEFAULT_ASPECT,
    names = LAYER_NAMES,
): Sequence {
    return {
        app: APP_ID,
        version: VERSION,
        aspect,
        shots: [newShot('1', names)],
    }
}

/** The tools as Draw opens them. */
export function newToolState(color: string, fillColor: string): ToolState {
    return {
        tool: 'pencil',
        settings: {
            pencil: { size: 3, opacity: 1 },
            brush: { size: 12, opacity: 1 },
            eraser: { size: 28, opacity: 1 },
            line: { size: 3, opacity: 1 },
            rect: { size: 3, opacity: 1 },
            ellipse: { size: 3, opacity: 1 },
            arrow: { size: 4, opacity: 1 },
            text: { size: 42, opacity: 1 },
            figure: { size: 6, opacity: 1 },
        },
        color,
        fillColor,
        shapeFill: false,
        arrowStyle: 'block',
        smoothing: 0.45,
        pressure: true,
        guides: { thirds: true, safe: false, centre: false },
        constrain: false,
        zoomOut: false,
    }
}

export const isDrawTool = (tool: ToolId): tool is DrawToolId =>
    !['select', 'eyedrop', 'hand', 'rotate', 'zoom'].includes(tool)

/** The thickest a tool draws. */
export const maxSize = (tool: DrawToolId): number =>
    tool === 'text' ? 240 : 200

/** The tool one step thicker or thinner. */
export function stepSize(tools: ToolState, by: 1 | -1): Partial<ToolState> {
    const { tool, settings } = tools
    if (!isDrawTool(tool)) return {}
    const { size } = settings[tool]
    const next = Math.round(size * (by > 0 ? 1.2 : 1 / 1.2) + by)
    return {
        settings: {
            ...settings,
            [tool]: {
                ...settings[tool],
                size: clamp(next, 1, maxSize(tool)),
            },
        },
    }
}

/* ---------- reading a stored drawing ---------- */

type Loose = Record<string, unknown>
const isObject = (v: unknown): v is Loose => typeof v === 'object' && v !== null
const text = (v: unknown, fallback: string) =>
    typeof v === 'string' && v ? v : fallback
const number = (v: unknown, fallback: number, min: number, max: number) =>
    typeof v === 'number' && Number.isFinite(v) ? clamp(v, min, max) : fallback

const isPoint = (q: unknown): q is Point =>
    Array.isArray(q) &&
    (q.length === 2 || q.length === 3) &&
    q.every((n) => Number.isFinite(n))

const TEXT_STYLE_KEYS = ['font', 'bold', 'italic', 'align', 'outline']

const STROKE_TYPES = new Set([
    'pencil',
    'brush',
    'eraser',
    'line',
    'rect',
    'ellipse',
    'arrow',
    'text',
    'image',
    'element',
    'figure',
])
const TWO_POINTS = new Set([
    'line',
    'rect',
    'ellipse',
    'arrow',
    'image',
    'element',
])

/** Null for what can't be drawn. */
function normalizeStroke(s: unknown): Stroke | null {
    if (!isObject(s) || typeof s.t !== 'string' || !STROKE_TYPES.has(s.t))
        return null
    const pts = Array.isArray(s.pts) ? s.pts.filter(isPoint) : []
    if (pts.length < (TWO_POINTS.has(s.t) ? 2 : 1)) return null
    if (s.t === 'text' && typeof s.text !== 'string') return null
    if (s.t === 'image' && !text(s.src, '').startsWith('data:image/'))
        return null
    const figure = s.t === 'figure' ? normalizeFigure({ ...s, pts }) : null
    if (s.t === 'figure' && !figure) return null
    const element = s.t === 'element' ? normalizeElement(s) : null
    if (s.t === 'element' && !element) return null
    const { assign: storedAssign, ...stored } = s
    const assign = normalizeAssign(storedAssign, s.t, s.ref)
    // A text's look (Text design's): only what's known is kept.
    if (s.t === 'text') for (const key of TEXT_STYLE_KEYS) delete stored[key]
    // An animal's "Which animal": only as `normalizeFigure` reads it.
    if (s.t === 'figure') delete stored.species
    // Hidden by its eye in Layers: only as `true`.
    delete stored.hidden
    // Grouped in Layers: only as an id.
    delete stored.group
    const style = s.t === 'text' ? readTextStyle(s) : null
    return {
        ...stored,
        id: text(s.id, uid()),
        color: text(s.color, 'black'),
        size: number(s.size, 3, 0.1, 2000),
        opacity: number(s.opacity, 1, 0, 1),
        ...(s.t === 'arrow'
            ? { style: s.style === 'line' ? 'line' : 'block' }
            : {}),
        pts: s.t === 'element' ? pts.slice(0, 2) : pts,
        ...figure,
        ...element,
        ...style,
        ...(assign ? { assign } : {}),
        ...(s.hidden === true && { hidden: true }),
        ...(typeof s.group === 'string' &&
            s.group !== '' &&
            s.group.length <= 60 && { group: s.group }),
    } as Stroke
}

function normalizeLayer(l: Loose): Layer {
    return {
        id: text(l.id, uid()),
        name: text(l.name, 'Layer'),
        visible: l.visible !== false,
        locked: l.locked === true,
        opacity: number(l.opacity, 1, 0, 1),
        strokes: (Array.isArray(l.strokes) ? l.strokes : [])
            .map(normalizeStroke)
            .filter((s) => s !== null),
    }
}

function normalizePanel(pn: Loose): Panel {
    const layers = Array.isArray(pn.layers) ? pn.layers.filter(isObject) : []
    return layers.length > 0
        ? { id: text(pn.id, uid()), layers: layers.map(normalizeLayer) }
        : { ...newPanel(), id: text(pn.id, uid()) }
}

function normalizeShot(s: Loose, index: number): Shot {
    const panels = Array.isArray(s.panels) ? s.panels.filter(isObject) : []
    const n = s.number
    return {
        id: text(s.id, uid()),
        number: typeof n === 'number' ? String(n) : text(n, String(index + 1)),
        panels: panels.length > 0 ? panels.map(normalizePanel) : [newPanel()],
        ...(s.figuresFromShot === true && { figuresFromShot: true }),
        ...(s.objectsFromShot === true && { objectsFromShot: true }),
        ...(typeof s.placedFromPicture === 'number' && {
            placedFromPicture: s.placedFromPicture,
        }),
    }
}

/** A copy of a stored drawing with anything missing filled in and anything
 *  that can't be drawn left out; null when it isn't a drawing at all. */
export function normalizeSequence(input: unknown): Sequence | null {
    if (!isObject(input) || !Array.isArray(input.shots)) return null
    const shots = structuredClone(input.shots).filter(isObject)
    if (shots.length === 0) return null
    const aspect =
        typeof input.aspect === 'string' && aspectRatio(input.aspect)
            ? input.aspect.trim()
            : DEFAULT_ASPECT
    return {
        app: APP_ID,
        version: VERSION,
        aspect,
        shots: shots.map(normalizeShot),
    }
}

/** Nothing would show on its picture: no strokes on the layers that show. */
export const isBlankPanel = (pn: Panel): boolean =>
    pn.layers.every(
        (l) => !l.visible || l.strokes.every((s) => s.t === 'eraser'),
    )

/* ---------- moving about ---------- */

export function clampNav(p: Sequence, n: Nav): Nav {
    const si = clamp(n.si, 0, p.shots.length - 1)
    const pi = clamp(n.pi, 0, p.shots[si].panels.length - 1)
    const li = clamp(n.li, 0, p.shots[si].panels[pi].layers.length - 1)
    return si === n.si && pi === n.pi && li === n.li ? n : { si, pi, li }
}

/* ---------- changes: what isn't changed is kept as the same object, which
 * the canvas's picture of each layer relies on ---------- */

export function updateShot(
    p: Sequence,
    si: number,
    fn: (s: Shot) => Shot,
): Sequence {
    return { ...p, shots: p.shots.map((s, i) => (i === si ? fn(s) : s)) }
}

export function updatePanel(
    p: Sequence,
    si: number,
    pi: number,
    fn: (pn: Panel) => Panel,
): Sequence {
    return updateShot(p, si, (s) => ({
        ...s,
        panels: s.panels.map((pn, i) => (i === pi ? fn(pn) : pn)),
    }))
}

export function updateLayer(
    p: Sequence,
    n: Nav,
    fn: (l: Layer) => Layer,
): Sequence {
    return updatePanel(p, n.si, n.pi, (pn) => ({
        ...pn,
        layers: pn.layers.map((l, i) => (i === n.li ? fn(l) : l)),
    }))
}

const inserted = <T>(list: T[], at: number, item: T): T[] => [
    ...list.slice(0, at),
    item,
    ...list.slice(at),
]
const without = <T>(list: T[], at: number): T[] =>
    list.filter((_, i) => i !== at)
/** A new layer above this one. */
export const addLayer = (p: Sequence, n: Nav, name: string): Sequence =>
    updatePanel(p, n.si, n.pi, (pn) => ({
        ...pn,
        layers: inserted(pn.layers, n.li + 1, newLayer(name)),
    }))

/** A panel keeps at least one layer. */
export const removeLayer = (p: Sequence, n: Nav): Sequence =>
    p.shots[n.si].panels[n.pi].layers.length < 2
        ? p
        : updatePanel(p, n.si, n.pi, (pn) => ({
              ...pn,
              layers: without(pn.layers, n.li),
          }))

/** Moves the layer to the place `to` (dragged in the list). */
export const moveLayerTo = (p: Sequence, n: Nav, to: number): Sequence => {
    const before = p.shots[n.si].panels[n.pi].layers
    if (to < 0 || to >= before.length || to === n.li) return p
    const layers = without(before, n.li)
    layers.splice(to, 0, before[n.li])
    return updatePanel(p, n.si, n.pi, (pn) => ({ ...pn, layers }))
}

/* ---------- the selection: pure functions on a layer's strokes ---------- */

// A figure's points follow from its pose and place, which move with them; an
// element's corners go about its middle, as it may be turned.
const mapPts = (
    s: Stroke,
    fn: (x: number, y: number) => [number, number],
): Stroke =>
    s.t === 'figure'
        ? transformFigure(s, fn)
        : s.t === 'element'
          ? transformElement(s, fn)
          : {
                ...s,
                pts: s.pts.map((q): Point => {
                    const [x, y] = fn(q[0], q[1])
                    return q.length > 2 ? [x, y, q[2] as number] : [x, y]
                }),
            }

export function transformStrokes(
    strokes: Stroke[],
    ids: ReadonlySet<string>,
    fn: (x: number, y: number) => [number, number],
    sizeK?: number,
): Stroke[] {
    return strokes.map((s) => {
        if (!ids.has(s.id)) return s
        const m = mapPts(s, fn)
        return sizeK && s.t !== 'image' ? { ...m, size: m.size * sizeK } : m
    })
}

export const translateStrokes = (
    strokes: Stroke[],
    ids: ReadonlySet<string>,
    dx: number,
    dy: number,
): Stroke[] => transformStrokes(strokes, ids, (x, y) => [x + dx, y + dy])

export function duplicateStrokes(
    strokes: Stroke[],
    ids: ReadonlySet<string>,
    offset = 24,
): { strokes: Stroke[]; newIds: string[] } {
    const clones = strokes
        .filter((s) => ids.has(s.id))
        .map((s) =>
            mapPts({ ...s, id: uid() }, (x, y) => [x + offset, y + offset]),
        )
    return {
        strokes: [...strokes, ...clones],
        newIds: clones.map((c) => c.id),
    }
}

export const deleteStrokes = (
    strokes: Stroke[],
    ids: ReadonlySet<string>,
): Stroke[] => strokes.filter((s) => !ids.has(s.id))

/** `strokes` with each of `ids` one step in front (`1`) or behind (`-1`)
 *  of the next thing shown (hidden ones are stepped over); one already at
 *  the front or the back, or against another of `ids`, stays. Later
 *  strokes are drawn on top. */
export function moveStrokes(
    strokes: Stroke[],
    ids: ReadonlySet<string>,
    by: 1 | -1,
): Stroke[] {
    const out = [...strokes]
    // The ones nearest where they go move first, so none passes another.
    const order = out.map((_, i) => i)
    if (by === 1) order.reverse()
    for (const i of order) {
        if (!ids.has(out[i].id)) continue
        let j = i + by
        while (out[j]?.hidden) j += by
        if (!out[j] || ids.has(out[j].id)) continue
        const [moved] = out.splice(i, 1)
        out.splice(j, 0, moved)
    }
    return out
}

/** `strokes` with `ids` hidden, and what's grouped under them in Layers
 *  with them, as its eye there does. */
export const hideStrokes = (
    strokes: Stroke[],
    ids: ReadonlySet<string>,
): Stroke[] =>
    strokes.map((s) =>
        ids.has(s.id) || (s.group != null && ids.has(s.group))
            ? { ...s, hidden: true }
            : s,
    )

/** `strokes` with each id in `groups` put under the thing drawn it names in
 *  Layers, or out of its group (`null`). */
export function withGroups<T extends { id?: unknown; group?: unknown }>(
    strokes: T[],
    groups: Record<string, string | null>,
): T[] {
    return strokes.map((s) => {
        if (typeof s.id !== 'string' || !(s.id in groups)) return s
        const group = groups[s.id]
        const out = { ...s }
        delete out.group
        return group ? { ...out, group } : out
    })
}

/** `strokes` with the one `id` hidden by its eye in Layers, or shown
 *  again; saved only as `hidden: true`. */
export function withHidden<T extends { id?: unknown; hidden?: unknown }>(
    strokes: T[],
    id: string,
    hidden: boolean,
): T[] {
    return strokes.map((s) => {
        if (s.id !== id) return s
        const shown = { ...s }
        delete shown.hidden
        return hidden ? { ...shown, hidden: true } : shown
    })
}
