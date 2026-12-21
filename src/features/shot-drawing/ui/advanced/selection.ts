import type { BrushPoint } from '../../engine/brushes'
import type { FramePoint, SketchStroke } from './brushes'

/** A box on the frame, in its units. */
export type FrameBox = { x: number; y: number; width: number; height: number }

/** The smallest a selection is scaled to, and its lines' thinnest. */
const MIN_SCALE = 0.05
const MIN_SIZE = 0.5

/** Whether `point` is inside the closed shape `polygon` (even-odd). */
export function insidePolygon(
    [x, y]: readonly [number, number, ...(number | undefined)[]],
    polygon: readonly FramePoint[],
): boolean {
    let inside = false
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const [xi, yi] = polygon[i]
        const [xj, yj] = polygon[j]
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)
            inside = !inside
    }
    return inside
}

/** The lines a selection box (its four corners) holds: those with most of
 *  their points inside. */
export function strokesInLasso(
    strokes: readonly SketchStroke[],
    lasso: readonly FramePoint[],
): string[] {
    if (lasso.length < 3) return []
    return strokes
        .filter((stroke) => {
            const inside = stroke.points.filter((p) =>
                insidePolygon(p, lasso),
            ).length
            return inside > 0 && inside * 2 >= stroke.points.length
        })
        .map((stroke) => stroke.id)
}

/** How far from a line, in the frame's units, a click still picks it. */
const PICK_SLACK = 8

/** How far `point` is from the segment from `a` to `b`. */
function distanceToSegment(
    [x, y]: FramePoint,
    [ax, ay]: BrushPoint,
    [bx, by]: BrushPoint,
): number {
    const dx = bx - ax
    const dy = by - ay
    const length = dx * dx + dy * dy
    const t = length
        ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / length))
        : 0
    return Math.hypot(x - (ax + t * dx), y - (ay + t * dy))
}

/** The line clicked at `point`: the top one within its width (and a little
 *  slack) of it. Eraser lines aren't picked: they show as nothing. */
export function strokeAt(
    strokes: readonly SketchStroke[],
    point: FramePoint,
): string | null {
    for (let i = strokes.length - 1; i >= 0; i--) {
        const stroke = strokes[i]
        if (stroke.brush === 'bevel-eraser') continue
        const reach = stroke.size / 2 + PICK_SLACK
        const { points } = stroke
        for (let j = 0; j < points.length; j++) {
            const from = points[j]
            const to = points[Math.min(j + 1, points.length - 1)]
            if (distanceToSegment(point, from, to) <= reach) return stroke.id
        }
    }
    return null
}

/** The box round some lines, their width included; null for none. */
export function boundsOf(strokes: readonly SketchStroke[]): FrameBox | null {
    let left = Infinity
    let top = Infinity
    let right = -Infinity
    let bottom = -Infinity
    for (const stroke of strokes) {
        const half = stroke.size / 2
        for (const [x, y] of stroke.points) {
            left = Math.min(left, x - half)
            top = Math.min(top, y - half)
            right = Math.max(right, x + half)
            bottom = Math.max(bottom, y + half)
        }
    }
    if (left === Infinity) return null
    return { x: left, y: top, width: right - left, height: bottom - top }
}

const mapPoints = (
    stroke: SketchStroke,
    at: (x: number, y: number) => [number, number],
): BrushPoint[] =>
    stroke.points.map(([x, y, ...rest]) => [...at(x, y), ...rest] as BrushPoint)

/** Lines moved by `dx`, `dy`. */
export const movedStrokes = (
    strokes: readonly SketchStroke[],
    dx: number,
    dy: number,
): SketchStroke[] =>
    strokes.map((stroke) => ({
        ...stroke,
        points: mapPoints(stroke, (x, y) => [x + dx, y + dy]),
    }))

/** Lines scaled by `k` about `origin`, their width with them. */
export const scaledStrokes = (
    strokes: readonly SketchStroke[],
    [ox, oy]: FramePoint,
    k: number,
): SketchStroke[] => {
    const scale = Math.max(MIN_SCALE, k)
    return strokes.map((stroke) => ({
        ...stroke,
        size: Math.max(MIN_SIZE, stroke.size * scale),
        points: mapPoints(stroke, (x, y) => [
            ox + (x - ox) * scale,
            oy + (y - oy) * scale,
        ]),
    }))
}

/** How much a drag from `from` to `to` scales about `origin`: along the
 *  line from the origin to where it started. */
export function scaleOf(
    [ox, oy]: FramePoint,
    from: FramePoint,
    to: FramePoint,
): number {
    const ax = from[0] - ox
    const ay = from[1] - oy
    const length = ax * ax + ay * ay
    if (!length) return 1
    return Math.max(MIN_SCALE, ((to[0] - ox) * ax + (to[1] - oy) * ay) / length)
}

/** The colour at a point of the drawing: the top layer's that has one
 *  there (`samples` top first, red, green, blue and alpha), as `#rrggbb`;
 *  null where nothing's drawn. */
export function pickedColour(
    samples: readonly (readonly number[])[],
): string | null {
    const found = samples.find((rgba) => (rgba[3] ?? 0) > 0)
    if (!found) return null
    return `#${found
        .slice(0, 3)
        .map((v) => v.toString(16).padStart(2, '0'))
        .join('')}`
}
