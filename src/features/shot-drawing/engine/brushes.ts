/**
 * Draw a shot's brushes: one renderer per brush, each with its own head.
 * A stroke's points carry the pen's pressure and tilt where the device sends
 * them; a mouse or finger draws at an even, middling pressure, upright.
 */

/** The brushes (the row's order is `BRUSH_ORDER`, keys 1 to 7). */
export const BRUSHES = [
    'fineliner',
    'fountain-pen',
    'graphite-pencil',
    'sketch-pencil',
    'felt-tip-marker',
    'round-paintbrush',
    'bevel-eraser',
] as const

export type BrushId = (typeof BRUSHES)[number]

/** x, y, then the pen's pressure (0 to 1) and tilt (`tiltX`, `tiltY`, in
 *  degrees from upright) when it sent them. */
export type BrushPoint = [number, number, number?, number?, number?]

/** A line drawn with a brush, in the frame's own units, with its brush's
 *  settings as they were (lines drawn before there were settings have none:
 *  ink, fully covering, the brush's own feel for pressure). */
export type SketchStroke = {
    id: string
    brush: BrushId
    size: number
    points: BrushPoint[]
    /** A CSS colour, or one of the app's (`var(--…)`). */
    colour?: string
    /** 0 to 1. */
    opacity?: number
    /** Thicker when pressed harder. */
    pressure?: boolean
}

/** Each brush's size to start with: a fine line for the pens, broad for the
 *  marker, the brush and the eraser. */
export const BRUSH_SIZES: Record<BrushId, number> = {
    fineliner: 3,
    'fountain-pen': 7,
    'graphite-pencil': 4,
    'sketch-pencil': 5,
    'felt-tip-marker': 16,
    'round-paintbrush': 14,
    'bevel-eraser': 28,
}

/** Pressure without a pen: in the middle. */
const NO_PRESSURE = 0.5

export const pressureOf = (pt: BrushPoint): number => pt[2] ?? NO_PRESSURE

/** Whether a brush gets thicker pressed harder until told otherwise: the
 *  fountain pen, the pencils and the round brush do; the fineliner, the
 *  marker and the eraser keep an even width. */
export const PRESSURE_BY_DEFAULT: Record<BrushId, boolean> = {
    fineliner: false,
    'fountain-pen': true,
    'graphite-pencil': true,
    'sketch-pencil': true,
    'felt-tip-marker': false,
    'round-paintbrush': true,
    'bevel-eraser': false,
}

export const pressureOn = (stroke: SketchStroke): boolean =>
    stroke.pressure ?? PRESSURE_BY_DEFAULT[stroke.brush]

/** The pressure a stroke draws a point with: the pen's when the stroke
 *  follows pressure, the middle otherwise. */
export const pressureAt = (stroke: SketchStroke, pt: BrushPoint): number =>
    pressureOn(stroke) ? pressureOf(pt) : NO_PRESSURE

/** Steady line: how far behind the pointer a steadied line follows, at
 *  each step (Off, Low, Medium, High). */
export const STEADY_AMOUNTS = [0, 0.35, 0.6, 0.8] as const
export type SteadyLevel = 0 | 1 | 2 | 3

/** The next point of a steadied line: part of the way from the last one to
 *  the pointer, so wobbles even out. Pressure and tilt are the pointer's. */
export function steadyPoint(
    last: BrushPoint,
    to: BrushPoint,
    level: SteadyLevel,
): BrushPoint {
    const follow = 1 - STEADY_AMOUNTS[level]
    const point = [...to] as BrushPoint
    point[0] = last[0] + (to[0] - last[0]) * follow
    point[1] = last[1] + (to[1] - last[1]) * follow
    return point
}

/** How far the pen leans (0 upright to 1 flat) and which way, where the
 *  device sends it; upright otherwise. */
export function tiltOf(pt: BrushPoint): { lean: number; angle: number } {
    const tx = pt[3] ?? 0
    const ty = pt[4] ?? 0
    const lean = Math.min(1, Math.hypot(tx, ty) / 90)
    return { lean, angle: Math.atan2(ty, tx) }
}

/** The fountain pen's nib and the eraser's bevel: their edge's slant when
 *  the pen sends no tilt (45° and 30° off horizontal). */
export const NIB_ANGLE = -Math.PI / 4
export const BEVEL_ANGLE = -Math.PI / 6

/** How a brush is laid on the drawing. */
export type BrushStyle = {
    /** How much each stroke covers: under 1 builds up where strokes cross. */
    alpha: number
    composite: GlobalCompositeOperation
    /** Soft edges, in the frame's units. */
    blur: number
}

/** Each brush's look, its pressure and tilt taken at the stroke's start. */
export function brushStyle(stroke: SketchStroke): BrushStyle {
    const first = stroke.points[0] ?? [0, 0]
    const opacity = Math.min(1, Math.max(0, stroke.opacity ?? 1))
    switch (stroke.brush) {
        case 'graphite-pencil': {
            // Soft grey that builds up; a harder press is darker, a pencil
            // laid flat shades lighter.
            const { lean } = tiltOf(first)
            const alpha =
                (0.25 + 0.45 * pressureAt(stroke, first)) * (1 - 0.4 * lean)
            return { alpha: alpha * opacity, composite: 'source-over', blur: 0 }
        }
        case 'sketch-pencil':
            // A storyboard artist's soft dark pencil: nearly solid, a
            // lighter touch a little greyer.
            return {
                alpha: (0.8 + 0.2 * pressureAt(stroke, first)) * opacity,
                composite: 'source-over',
                blur: 0,
            }
        case 'felt-tip-marker':
            // See-through, darker where strokes cross.
            return { alpha: 0.55 * opacity, composite: 'multiply', blur: 0 }
        case 'round-paintbrush':
            return {
                alpha: 0.92 * opacity,
                composite: 'source-over',
                blur: stroke.size / 4,
            }
        case 'bevel-eraser':
            // Below full opacity it rubs out only some of what's under it.
            return { alpha: opacity, composite: 'destination-out', blur: 0 }
        default:
            return { alpha: opacity, composite: 'source-over', blur: 0 }
    }
}

/** How far along the stroke each point is, and its whole length. */
function lengths(points: readonly BrushPoint[]) {
    const along = [0]
    for (let i = 1; i < points.length; i++)
        along.push(
            along[i - 1] +
                Math.hypot(
                    points[i][0] - points[i - 1][0],
                    points[i][1] - points[i - 1][1],
                ),
        )
    return { along, total: along.at(-1) ?? 0 }
}

/**
 * The stroke's width at each point, for the brushes drawn as a ribbon
 * (all but the fountain pen and the eraser, whose edge is swept):
 * the fineliner even, the pencil broader when leaning, the marker broad,
 * the round brush swelling with pressure and tapering at both ends, the
 * sketch pencil swelling with pressure and tapering to a point at both
 * ends, as a quick pencil stroke does. With
 * pressure on, the fineliner and the marker get thicker pressed harder too.
 */
export function brushWidths(stroke: SketchStroke): number[] {
    const { size, points } = stroke
    // The even brushes' swell with pressure: none in the middle.
    const press = (pt: BrushPoint) => 0.4 + 1.2 * pressureAt(stroke, pt)
    switch (stroke.brush) {
        case 'graphite-pencil':
            return points.map(
                (pt) =>
                    size *
                    (0.7 + 0.6 * pressureAt(stroke, pt)) *
                    (1 + 2 * tiltOf(pt).lean),
            )
        case 'sketch-pencil': {
            const { along, total } = lengths(points)
            const taper = Math.min(total * 0.3, size * 8)
            return points.map((pt, i) => {
                const swell = 0.35 + 1.3 * pressureAt(stroke, pt)
                const ends =
                    taper > 0
                        ? Math.min(
                              1,
                              along[i] / taper,
                              (total - along[i]) / taper,
                          )
                        : 1
                return (
                    size *
                    swell *
                    (1 + 0.5 * tiltOf(pt).lean) *
                    (0.15 + 0.85 * Math.sqrt(ends))
                )
            })
        }
        case 'felt-tip-marker':
            return points.map(
                (pt) => size * press(pt) * (1 + 0.5 * tiltOf(pt).lean),
            )
        case 'round-paintbrush': {
            const { along, total } = lengths(points)
            const taper = Math.min(total * 0.4, size * 6)
            return points.map((pt, i) => {
                const swell = 0.15 + 1.7 * pressureAt(stroke, pt)
                const ends =
                    taper > 0
                        ? Math.min(
                              1,
                              along[i] / taper,
                              (total - along[i]) / taper,
                          )
                        : 1
                return (
                    size *
                    swell *
                    (0.08 + 0.92 * Math.sin((ends * Math.PI) / 2))
                )
            })
        }
        default:
            return points.map((pt) => size * press(pt))
    }
}

/** Half the swept edge (nib or bevel) at a point: along its slant, its
 *  length from the size and pressure. Tilt turns it where the pen sends it. */
export function edgeAt(stroke: SketchStroke, pt: BrushPoint): [number, number] {
    const eraser = stroke.brush === 'bevel-eraser'
    const { lean, angle } = tiltOf(pt)
    const slant =
        lean > 0.05 ? angle + Math.PI / 2 : eraser ? BEVEL_ANGLE : NIB_ANGLE
    const p = pressureAt(stroke, pt)
    const half = eraser
        ? (stroke.size / 2) * (0.4 + 1.2 * p)
        : (stroke.size / 2) * (0.6 + 0.8 * p)
    return [Math.cos(slant) * half, Math.sin(slant) * half]
}

/** How thick a swept edge draws going in `direction` (radians): its full
 *  length across the way it moves, a hairline along it. */
export function sweptThickness(
    edge: [number, number],
    direction: number,
): number {
    const across = Math.abs(
        edge[0] * Math.sin(direction) - edge[1] * Math.cos(direction),
    )
    return Math.max(0.6, 2 * across)
}

/** A point between `a` and `b`, `t` of the way; pressure and tilt too,
 *  when both have them. */
function between(a: BrushPoint, b: BrushPoint, t: number): BrushPoint {
    const mix = (i: number) => {
        const x = a[i]
        const y = b[i]
        return x === undefined || y === undefined ? undefined : x + (y - x) * t
    }
    const point: BrushPoint = [mix(0) ?? 0, mix(1) ?? 0]
    for (const i of [2, 3, 4]) {
        const value = mix(i)
        if (value === undefined) break
        point[i] = value
    }
    return point
}

/** Points closer than this to the last one kept are a hand's jitter, not
 *  the line (in the frame's units). */
const JITTER = 3
/** How many times the wobble is evened out, each point towards the
 *  middle of its neighbours. */
const EVEN_PASSES = 3
/** How many times each corner is cut: enough for round curves. */
const SMOOTH_PASSES = 3

/**
 * The line as drawn, smooth: the jitter dropped, the wobble a hand makes
 * evened out (each point drawn towards its neighbours), then its corners
 * rounded (Chaikin's corner cutting). A mouse or pen sends points a few
 * pixels apart, which joined straight show as sharp bends. The ends stay
 * where they were. Only the drawing: the kept points don't change.
 */
export function smoothPoints(points: readonly BrushPoint[]): BrushPoint[] {
    const last = points.at(-1)
    if (!last || points.length < 3) return [...points]
    let pts: BrushPoint[] = [points[0]]
    for (const pt of points.slice(1, -1)) {
        const kept = pts[pts.length - 1]
        if (Math.hypot(pt[0] - kept[0], pt[1] - kept[1]) >= JITTER) pts.push(pt)
    }
    pts.push(last)
    for (let pass = 0; pass < EVEN_PASSES && pts.length > 2; pass++)
        pts = pts.map((pt, i) =>
            i === 0 || i === pts.length - 1
                ? pt
                : between(between(pts[i - 1], pts[i + 1], 0.5), pt, 0.5),
        )
    for (let pass = 0; pass < SMOOTH_PASSES && pts.length > 2; pass++) {
        const next: BrushPoint[] = [pts[0]]
        for (let i = 0; i < pts.length - 1; i++) {
            next.push(between(pts[i], pts[i + 1], 0.25))
            next.push(between(pts[i], pts[i + 1], 0.75))
        }
        next.push(pts[pts.length - 1])
        pts = next
    }
    return pts
}

/** A ribbon round the points at their widths, with round ends. */
function ribbon(
    c: CanvasRenderingContext2D,
    pts: BrushPoint[],
    widths: number[],
) {
    const n = pts.length
    c.beginPath()
    if (n === 1) {
        c.arc(pts[0][0], pts[0][1], widths[0] / 2, 0, Math.PI * 2)
        return
    }
    const left: [number, number][] = []
    const right: [number, number][] = []
    for (let i = 0; i < n; i++) {
        const a = pts[Math.max(0, i - 1)]
        const b = pts[Math.min(n - 1, i + 1)]
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
        const nx = -(b[1] - a[1]) / len
        const ny = (b[0] - a[0]) / len
        const h = widths[i] / 2
        left.push([pts[i][0] + nx * h, pts[i][1] + ny * h])
        right.push([pts[i][0] - nx * h, pts[i][1] - ny * h])
    }
    c.moveTo(left[0][0], left[0][1])
    for (let i = 1; i < n; i++) c.lineTo(left[i][0], left[i][1])
    const end = Math.atan2(
        left[n - 1][1] - pts[n - 1][1],
        left[n - 1][0] - pts[n - 1][0],
    )
    c.arc(
        pts[n - 1][0],
        pts[n - 1][1],
        widths[n - 1] / 2,
        end,
        end - Math.PI,
        true,
    )
    for (let i = n - 1; i >= 0; i--) c.lineTo(right[i][0], right[i][1])
    const start = Math.atan2(right[0][1] - pts[0][1], right[0][0] - pts[0][0])
    c.arc(pts[0][0], pts[0][1], widths[0] / 2, start, start - Math.PI, true)
    c.closePath()
}

/** The swept edge (nib or bevel): every place the edge passed, so the
 *  stroke is thin and thick by direction. Each piece is filled on its own
 *  (the pen and the eraser cover fully, so overlaps don't show): one path
 *  would leave holes where the stroke turns back. A dot is the edge itself. */
function swept(c: CanvasRenderingContext2D, stroke: SketchStroke) {
    const pts = stroke.points
    for (let i = pts.length === 1 ? 0 : 1; i < pts.length; i++) {
        const a = pts[Math.max(0, i - 1)]
        const b = pts[i]
        const [ax, ay] = edgeAt(stroke, a)
        const [bx, by] = edgeAt(stroke, b)
        // The dot's thickness: a hairline across the edge.
        const len = Math.hypot(bx, by) || 1
        const [dx, dy] = a === b ? [-by / len / 2, bx / len / 2] : [0, 0]
        c.beginPath()
        c.moveTo(a[0] + ax - dx, a[1] + ay - dy)
        c.lineTo(b[0] + bx + dx, b[1] + by + dy)
        c.lineTo(b[0] - bx + dx, b[1] - by + dy)
        c.lineTo(a[0] - ax - dx, a[1] - ay - dy)
        c.closePath()
        c.fill()
    }
}

/** The pencil's grain: specks of its colour, made once per colour. */
const grains = new Map<string, CanvasPattern | null>()

function grain(
    c: CanvasRenderingContext2D,
    colour: string,
): CanvasPattern | null {
    if (grains.has(colour)) return grains.get(colour) ?? null
    let pattern: CanvasPattern | null = null
    const tile =
        typeof document === 'undefined'
            ? null
            : document.createElement('canvas')
    const g = tile?.getContext('2d')
    if (tile && g) {
        tile.width = tile.height = 48
        g.fillStyle = colour
        // Always the same specks, so a sketch looks the same each time.
        let seed = 7
        const random = () =>
            ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
        for (let i = 0; i < 900; i++) {
            g.globalAlpha = 0.25 + 0.75 * random()
            g.fillRect(random() * 48, random() * 48, 1.2, 1.2)
        }
        pattern = c.createPattern?.(tile, 'repeat') ?? null
    }
    grains.set(colour, pattern)
    return pattern
}

/** Draws one stroke with its brush's head, in `colour` (the eraser rubs
 *  out whatever is under it), its corners rounded. */
export function drawBrushStroke(
    c: CanvasRenderingContext2D,
    kept: SketchStroke,
    colour: string,
): void {
    if (!kept.points.length) return
    const stroke = { ...kept, points: smoothPoints(kept.points) }
    const style = brushStyle(stroke)
    c.save()
    c.globalAlpha = style.alpha
    c.globalCompositeOperation = style.composite
    c.fillStyle = colour
    if (style.blur) {
        c.shadowBlur = style.blur
        c.shadowColor = colour
    }
    if (stroke.brush === 'graphite-pencil') {
        // The grain over a faint even grey.
        ribbon(c, stroke.points, brushWidths(stroke))
        c.globalAlpha = style.alpha * 0.45
        c.fill()
        const pattern = grain(c, colour)
        if (pattern) {
            c.globalAlpha = style.alpha
            c.fillStyle = pattern
            c.fill()
        }
    } else if (stroke.brush === 'sketch-pencil') {
        // A solid tapering core, then the grain on a slightly wider
        // ribbon round it: the rough, graphite edge of a sketch line.
        const widths = brushWidths(stroke)
        ribbon(c, stroke.points, widths)
        c.fill()
        const pattern = grain(c, colour)
        if (pattern) {
            ribbon(
                c,
                stroke.points,
                widths.map((w) => w * 1.35 + 0.6),
            )
            c.fillStyle = pattern
            c.fill()
        }
    } else if (
        stroke.brush === 'fountain-pen' ||
        stroke.brush === 'bevel-eraser'
    ) {
        swept(c, stroke)
    } else {
        ribbon(c, stroke.points, brushWidths(stroke))
        c.fill()
    }
    c.restore()
}
