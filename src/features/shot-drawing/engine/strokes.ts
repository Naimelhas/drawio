import {
    elementById,
    elementCorners,
    insideElement,
    isPackRef,
    loadElementPack,
    subscribeElementPack,
} from '../model/elements'
import { faceMarks, headRadius, rigOf } from '../model/figureRig'
import { clamp, frameSize } from '../model/model'
import { outlineColour, outlineWidth, textFont } from '../model/textStyle'
import type {
    ArrowStroke,
    Aspect,
    ElementStroke,
    FigureStroke,
    Panel,
    Point,
    Stroke,
    TextStroke,
} from '../model/types'

type Ctx = CanvasRenderingContext2D
/** Left, top, right, bottom. */
export type BBox = [number, number, number, number]

// The sheet a drawing is made on, and what a camera arrow is filled with. Part
// of the picture that gets saved, so it's white whatever the theme.
const PAPER = 'white'
const DEFAULT_INK = 'black'

/** The app's own font, so a text in a drawing looks as the page does. */
export const drawingFont = (size: number): string =>
    `700 ${size}px ${getComputedStyle(document.body).fontFamily || 'sans-serif'}`

/* ---------- pictures: one shared cache; listeners draw again when a picture
 * finishes loading ---------- */
const imgCache = new Map<string, HTMLImageElement>()
const imgListeners = new Set<() => void>()
let imgVersion = 0

export const imageStore = {
    get(src: string): HTMLImageElement {
        let im = imgCache.get(src)
        if (!im) {
            im = new Image()
            im.onload = () => {
                imgVersion++
                for (const listener of imgListeners) listener()
            }
            im.src = src
            imgCache.set(src, im)
        }
        return im
    },
    subscribe(fn: () => void): () => void {
        imgListeners.add(fn)
        return () => {
            imgListeners.delete(fn)
        }
    },
    version: (): number => imgVersion,
}

/* ---------- freehand outline with pressure and taper ---------- */
function freehandPath(
    c: Ctx,
    s: Extract<Stroke, { t: 'pencil' | 'brush' | 'eraser' }>,
): void {
    const { pts, size: base } = s
    const n = pts.length
    const usePressure = s.pr !== false
    const along = [0]
    let total = 0
    for (let i = 1; i < n; i++) {
        total += Math.hypot(
            pts[i][0] - pts[i - 1][0],
            pts[i][1] - pts[i - 1][1],
        )
        along.push(total)
    }
    const taper =
        s.t === 'brush'
            ? Math.min(total * 0.35, base * 5)
            : s.t === 'pencil'
              ? Math.min(total * 0.2, base * 2)
              : 0
    const w: number[] = pts.map((pt, i) => {
        let k = usePressure ? 0.2 + 0.8 * (pt[2] ?? 1) : 1
        if (taper > 0) {
            const t = Math.min(1, along[i] / taper, (total - along[i]) / taper)
            k *= 0.22 + 0.78 * Math.sin((t * Math.PI) / 2)
        }
        return Math.max(0.35, (base * k) / 2)
    })
    c.beginPath()
    if (n === 1 || total < 0.5) {
        c.arc(pts[0][0], pts[0][1], Math.max(w[0], base * 0.3), 0, Math.PI * 2)
        return
    }
    const left: [number, number][] = []
    const right: [number, number][] = []
    let a0 = 0
    let an = 0
    for (let i = 0; i < n; i++) {
        const pa = pts[Math.max(0, i - 1)]
        const pb = pts[Math.min(n - 1, i + 1)]
        const dx = pb[0] - pa[0]
        const dy = pb[1] - pa[1]
        const len = Math.hypot(dx, dy) || 1
        const nx = -dy / len
        const ny = dx / len
        left.push([pts[i][0] + nx * w[i], pts[i][1] + ny * w[i]])
        right.push([pts[i][0] - nx * w[i], pts[i][1] - ny * w[i]])
        if (i === 0) a0 = Math.atan2(ny, nx)
        if (i === n - 1) an = Math.atan2(ny, nx)
    }
    c.moveTo(left[0][0], left[0][1])
    for (let i = 1; i < n; i++) c.lineTo(left[i][0], left[i][1])
    c.arc(pts[n - 1][0], pts[n - 1][1], w[n - 1], an, an - Math.PI, true)
    for (let i = n - 1; i >= 0; i--) c.lineTo(right[i][0], right[i][1])
    c.arc(pts[0][0], pts[0][1], w[0], a0 + Math.PI, a0, true)
    c.closePath()
}

/** A stickman or animal: its bones, a round head, and the mark on the head
 *  that shows which way it looks. */
function drawFigure(c: Ctx, s: FigureStroke): void {
    const p = s.pts
    const r = headRadius(s)
    const { bones, head } = rigOf(s)
    const [hx, hy] = p[head]
    c.lineWidth = s.size
    c.beginPath()
    for (const [a, b] of bones) {
        if (a === head || b === head) {
            // The neck (and an animal's muzzle) stops at the head's edge.
            const other = a === head ? b : a
            const dx = hx - p[other][0]
            const dy = hy - p[other][1]
            const k = Math.max(0, 1 - r / (Math.hypot(dx, dy) || 1))
            c.moveTo(p[other][0], p[other][1])
            c.lineTo(p[other][0] + dx * k, p[other][1] + dy * k)
            continue
        }
        c.moveTo(p[a][0], p[a][1])
        c.lineTo(p[b][0], p[b][1])
    }
    c.stroke()
    c.beginPath()
    c.arc(hx, hy, r, 0, Math.PI * 2)
    c.stroke()
    const { eyes, nose } = faceMarks(s)
    const eye = Math.max(s.size * 0.6, r * 0.1)
    for (const [x, y] of eyes) {
        c.beginPath()
        c.arc(x, y, eye, 0, Math.PI * 2)
        c.fill()
    }
    if (nose) {
        c.beginPath()
        c.moveTo(nose[0][0], nose[0][1])
        c.lineTo(nose[1][0], nose[1][1])
        c.stroke()
    }
}

/* ---------- elements: each library drawing made once, then placed ---------- */
interface ElementPaths {
    stroke: Path2D
    fill?: Path2D
}
const elementPaths = new Map<string, ElementPaths>()

// Once the pack has loaded, its drawings show in place of their boxes.
subscribeElementPack(() => {
    imgVersion++
    for (const listener of imgListeners) listener()
})

function elementPath(ref: string): ElementPaths | null {
    if (typeof Path2D === 'undefined') return null
    let paths = elementPaths.get(ref)
    if (!paths) {
        const def = elementById(ref)
        // One the library no longer has shows as its box, as does a pack
        // drawing while the pack is loading (kept only once it's there).
        if (!def && isPackRef(ref)) {
            void loadElementPack().catch(() => {})
            return { stroke: new Path2D('M0 0 H1 V1 H0 Z') }
        }
        paths = {
            stroke: new Path2D(def?.d ?? 'M0 0 H1 V1 H0 Z'),
            fill: def?.fill ? new Path2D(def.fill) : undefined,
        }
        elementPaths.set(ref, paths)
    }
    return paths
}

/** A library drawing in its box, turned about its middle. Its lines keep the
 *  stroke's width however it's stretched; its dots are filled in its colour. */
function drawElement(c: Ctx, s: ElementStroke): void {
    const paths = elementPath(s.ref)
    if (!paths) return
    const def = elementById(s.ref) ?? { w: 1, h: 1 }
    const [a, b] = s.pts
    const w = b[0] - a[0]
    const h = b[1] - a[1]
    if (Math.abs(w) < 0.5 || Math.abs(h) < 0.5) return
    c.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
    c.rotate(((s.rot ?? 0) * Math.PI) / 180)
    const fit = new DOMMatrix()
        .scale(w / def.w, h / def.h)
        .translate(-def.w / 2, -def.h / 2)
    const placed = new Path2D()
    placed.addPath(paths.stroke, fit)
    c.lineWidth = s.size
    c.stroke(placed)
    if (paths.fill) {
        const dots = new Path2D()
        dots.addPath(paths.fill, fit)
        c.fill(dots)
    }
}

const blockShaft = (s: ArrowStroke): number => Math.max(s.size * 3, 12)

function drawArrow(c: Ctx, s: ArrowStroke): void {
    const [a, b] = s.pts
    const dx = b[0] - a[0]
    const dy = b[1] - a[1]
    const len = Math.hypot(dx, dy)
    if (len < 1) return
    const ux = dx / len
    const uy = dy / len
    const nx = -uy
    const ny = ux
    if (s.style === 'block') {
        const sw = blockShaft(s)
        const hw = sw * 2.3
        const hl = Math.min(sw * 2.4, len * 0.6)
        const bx = b[0] - ux * hl
        const by = b[1] - uy * hl
        c.beginPath()
        c.moveTo(a[0] + (nx * sw) / 2, a[1] + (ny * sw) / 2)
        c.lineTo(bx + (nx * sw) / 2, by + (ny * sw) / 2)
        c.lineTo(bx + (nx * hw) / 2, by + (ny * hw) / 2)
        c.lineTo(b[0], b[1])
        c.lineTo(bx - (nx * hw) / 2, by - (ny * hw) / 2)
        c.lineTo(bx - (nx * sw) / 2, by - (ny * sw) / 2)
        c.lineTo(a[0] - (nx * sw) / 2, a[1] - (ny * sw) / 2)
        c.closePath()
        const filled = s.fill && s.fillColor
        const alpha = c.globalAlpha
        c.globalAlpha = filled ? alpha : alpha * 0.92
        c.fillStyle = filled ? s.fillColor! : PAPER
        c.fill()
        c.globalAlpha = alpha
        c.lineWidth = Math.max(2, s.size * 0.6)
        c.strokeStyle = s.color
        c.stroke()
    } else {
        const hl = Math.min(Math.max(s.size * 4.5, 14), len * 0.5)
        const hw = hl * 0.75
        c.lineWidth = s.size
        c.beginPath()
        c.moveTo(a[0], a[1])
        c.lineTo(b[0] - ux * hl * 0.6, b[1] - uy * hl * 0.6)
        c.stroke()
        c.beginPath()
        c.moveTo(b[0], b[1])
        c.lineTo(b[0] - ux * hl + (nx * hw) / 2, b[1] - uy * hl + (ny * hw) / 2)
        c.lineTo(b[0] - ux * hl - (nx * hw) / 2, b[1] - uy * hl - (ny * hw) / 2)
        c.closePath()
        c.fill()
    }
}

export function drawStroke(c: Ctx, s: Stroke): void {
    // Hidden by its eye in Layers.
    if (s.hidden) return
    c.save()
    c.globalAlpha = s.opacity ?? 1
    if (s.t === 'eraser') {
        c.globalCompositeOperation = 'destination-out'
        c.globalAlpha = 1
    }
    c.fillStyle = c.strokeStyle = s.color || DEFAULT_INK
    c.lineCap = 'round'
    c.lineJoin = 'round'
    const p = s.pts
    switch (s.t) {
        case 'pencil':
        case 'brush':
        case 'eraser':
            freehandPath(c, s)
            c.fill()
            break
        case 'line':
            c.lineWidth = s.size
            c.beginPath()
            c.moveTo(p[0][0], p[0][1])
            c.lineTo(p[1][0], p[1][1])
            c.stroke()
            break
        case 'rect':
        case 'ellipse': {
            const x = Math.min(p[0][0], p[1][0])
            const y = Math.min(p[0][1], p[1][1])
            const w = Math.abs(p[1][0] - p[0][0])
            const h = Math.abs(p[1][1] - p[0][1])
            c.beginPath()
            if (s.t === 'rect') c.rect(x, y, w, h)
            else
                c.ellipse(
                    x + w / 2,
                    y + h / 2,
                    Math.max(w / 2, 0.1),
                    Math.max(h / 2, 0.1),
                    0,
                    0,
                    Math.PI * 2,
                )
            if (s.fill && s.fillColor) {
                c.fillStyle = s.fillColor
                c.fill()
            }
            c.lineWidth = s.size
            c.stroke()
            break
        }
        case 'arrow':
            drawArrow(c, s)
            break
        case 'text': {
            c.font = textFont(s)
            c.textBaseline = 'top'
            const lines = textLines(c, s)
            // The outline under the letters, so it doesn't thin them.
            if (s.outline) {
                c.strokeStyle = outlineColour(s.color)
                c.lineWidth = outlineWidth(s.size)
                c.lineJoin = 'round'
                for (const line of lines)
                    c.strokeText(line.text, line.x, line.y)
            }
            for (const line of lines) c.fillText(line.text, line.x, line.y)
            break
        }
        case 'figure':
            drawFigure(c, s)
            break
        case 'element':
            drawElement(c, s)
            break
        case 'image': {
            const im = imageStore.get(s.src)
            if (im.complete && im.naturalWidth) {
                const [a, b] = p
                const w = Math.abs(b[0] - a[0])
                const h = Math.abs(b[1] - a[1])
                c.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
                c.scale(
                    Math.sign(b[0] - a[0]) || 1,
                    Math.sign(b[1] - a[1]) || 1,
                )
                c.drawImage(im, -w / 2, -h / 2, w, h)
            }
            break
        }
    }
    c.restore()
}

let measureCtx: Ctx | null = null

/** A text's lines and where each starts: lined up left, in the middle or
 *  right within the widest one, the text's point its top left corner. */
function textLines(
    c: Ctx,
    s: TextStroke,
): { text: string; x: number; y: number }[] {
    const [x, y] = s.pts[0]
    const lines = s.text.split('\n')
    const widths = lines.map((line) => c.measureText(line).width)
    const widest = Math.max(...widths)
    const shift = s.align === 'center' ? 0.5 : s.align === 'right' ? 1 : 0
    return lines.map((text, i) => ({
        text,
        x: x + (widest - widths[i]) * shift,
        y: y + i * s.size * 1.2,
    }))
}

export function bbox(s: Stroke): BBox {
    if (s.t === 'text') {
        const p = s.pts
        measureCtx ??= document.createElement('canvas').getContext('2d')
        const lines = s.text.split('\n')
        let w = 0
        if (measureCtx) {
            const c = measureCtx
            c.font = textFont(s)
            w = Math.max(...lines.map((l) => c.measureText(l).width))
        }
        const pad = s.outline ? outlineWidth(s.size) / 2 : 0
        return [
            p[0][0] - pad,
            p[0][1] - pad,
            p[0][0] + w + pad,
            p[0][1] + lines.length * s.size * 1.2 + pad,
        ]
    }
    const p = s.t === 'element' ? elementCorners(s) : s.pts
    let pad = s.t === 'image' ? 0 : s.size / 2
    // The head and its nose reach past its middle.
    if (s.t === 'figure') pad += headRadius(s) * 1.4
    if (s.t === 'arrow')
        pad =
            s.style === 'block'
                ? blockShaft(s) * 1.2
                : Math.max(s.size * 4.5, 14) * 0.5
    const xs = p.map((q) => q[0])
    const ys = p.map((q) => q[1])
    return [
        xs.reduce((a, b) => Math.min(a, b)) - pad,
        ys.reduce((a, b) => Math.min(a, b)) - pad,
        xs.reduce((a, b) => Math.max(a, b)) + pad,
        ys.reduce((a, b) => Math.max(a, b)) + pad,
    ]
}

export function unionBBox(strokes: Stroke[]): BBox {
    return strokes
        .map(bbox)
        .reduce<BBox>(
            (b, q) => [
                Math.min(b[0], q[0]),
                Math.min(b[1], q[1]),
                Math.max(b[2], q[2]),
                Math.max(b[3], q[3]),
            ],
            [Infinity, Infinity, -Infinity, -Infinity],
        )
}

/* ---------- what a press lands on ---------- */

function distance(x: number, y: number, a: Point, b: Point): number {
    const dx = b[0] - a[0]
    const dy = b[1] - a[1]
    const along = ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1)
    const k = clamp(along, 0, 1)
    return Math.hypot(x - a[0] - dx * k, y - a[1] - dy * k)
}

/** Whether the point is on what the stroke draws, `pad` more or less: inside
 *  an outlined shape isn't. */
export function touches(s: Stroke, x: number, y: number, pad: number): boolean {
    const [x0, y0, x1, y1] = bbox(s)
    if (x < x0 - pad || x > x1 + pad || y < y0 - pad || y > y1 + pad)
        return false
    if (s.t === 'eraser') return false
    if (s.t === 'text' || s.t === 'image') return true
    if (s.t === 'element') return insideElement(s, x, y, pad + s.size / 2)
    if (s.t === 'figure') {
        const reach = pad + s.size / 2
        const { bones, head } = rigOf(s)
        const [hx, hy] = s.pts[head]
        const fromHead = Math.hypot(x - hx, y - hy)
        return (
            Math.abs(fromHead - headRadius(s)) <= reach ||
            fromHead <= headRadius(s) ||
            bones.some(([a, b]) => distance(x, y, s.pts[a], s.pts[b]) <= reach)
        )
    }
    const [a, b = a] = s.pts
    const reach = pad + s.size / 2
    if (s.t === 'rect' || s.t === 'ellipse') {
        if (s.t === 'rect') {
            if (s.fill) return true
            const corners: Point[] = [a, [b[0], a[1]], b, [a[0], b[1]], a]
            return nearPath(corners, x, y, reach)
        }
        const rx = Math.max(Math.abs(b[0] - a[0]) / 2, 0.1)
        const ry = Math.max(Math.abs(b[1] - a[1]) / 2, 0.1)
        const dx = x - (a[0] + b[0]) / 2
        const dy = y - (a[1] + b[1]) / 2
        // 1 on the edge, less inside it.
        const out = (kx: number, ky: number) => Math.hypot(dx / kx, dy / ky)
        if (out(rx + reach, ry + reach) > 1) return false
        return (
            s.fill === true ||
            rx <= reach ||
            ry <= reach ||
            out(rx - reach, ry - reach) >= 1
        )
    }
    const wide =
        s.t === 'arrow' && s.style === 'block' ? blockShaft(s) / 2 : s.size / 2
    return nearPath(s.pts, x, y, pad + wide)
}

function nearPath(pts: Point[], x: number, y: number, reach: number): boolean {
    return pts.some(
        (p, i) => distance(x, y, pts[Math.max(0, i - 1)], p) <= reach,
    )
}

/* ---------- each layer is drawn alone, so erasers only cut their own
 * layer ---------- */

/** Draws a panel's layers; the context's own transform isn't used. */
export function compositePanel(
    target: Ctx,
    panel: Panel,
    matrix: DOMMatrix,
    w: number,
    h: number,
): void {
    const sheet = document.createElement('canvas')
    sheet.width = w
    sheet.height = h
    const sx = sheet.getContext('2d')
    if (!sx) return
    for (const layer of panel.layers) {
        if (!layer.visible || !layer.strokes.length) continue
        sx.setTransform(1, 0, 0, 1, 0, 0)
        sx.clearRect(0, 0, w, h)
        sx.setTransform(matrix)
        for (const s of layer.strokes) drawStroke(sx, s)
        target.save()
        target.setTransform(1, 0, 0, 1, 0, 0)
        target.globalAlpha = layer.opacity
        target.drawImage(sheet, 0, 0)
        target.restore()
    }
}

/** A panel's frame as a picture on white paper, `outW` wide; see-through
 *  without the paper (`paper: false`). */
export function renderPanelCanvas(
    panel: Panel,
    aspect: Aspect,
    outW: number,
    { paper = true }: { paper?: boolean } = {},
): HTMLCanvasElement {
    const f = frameSize(aspect)
    const scale = outW / f.w
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(outW))
    canvas.height = Math.max(1, Math.round(f.h * scale))
    const { width, height } = canvas
    const c = canvas.getContext('2d')
    if (!c) return canvas
    if (paper) {
        c.fillStyle = PAPER
        c.fillRect(0, 0, width, height)
    }
    compositePanel(
        c,
        panel,
        new DOMMatrix().translate(width / 2, height / 2).scale(scale),
        width,
        height,
    )
    return canvas
}
