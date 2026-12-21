import type { FramePoint } from './brushes'
import type { FrameBox } from './selection'

/** The paper shapes, back of the bar's stack to front. */
export const PAPER_SHAPES = [
    'hexagon',
    'pentagon',
    'rectangle',
    'semi-circle',
    'triangle',
    'square',
    'circle',
] as const

export type PaperShape = (typeof PAPER_SHAPES)[number]

/**
 * A shape put on the frame from Paper shapes: drawn plainly (a fill and an
 * outline), in the box it's given, in the frame's own units. Colours are
 * CSS colours or the app's (`var(--…)`).
 */
export type SketchShape = {
    id: string
    shape: PaperShape
    x: number
    y: number
    width: number
    height: number
    fill: string
    outline: string
    /** The outline's width; 0 for none. */
    thickness: number
}

/** A new shape's look: white, with a black outline. */
export const SHAPE_FILL = 'var(--white)'
export const SHAPE_OUTLINE = 'var(--ink)'
export const SHAPE_THICKNESS = 4
/** The outline's thickest. */
export const MAX_THICKNESS = 40
/** The smallest a shape is sized to. */
const MIN_SIDE = 12

/** A shape's size when it's put on the frame: its own proportions. */
const SIZES: Record<PaperShape, [number, number]> = {
    circle: [240, 240],
    square: [240, 240],
    triangle: [260, 230],
    rectangle: [320, 200],
    'semi-circle': [300, 150],
    pentagon: [250, 240],
    hexagon: [250, 240],
}

/** A new shape, its middle at `at`. */
export function newShape(shape: PaperShape, [x, y]: FramePoint): SketchShape {
    const [width, height] = SIZES[shape]
    return {
        id: crypto.randomUUID(),
        shape,
        x: x - width / 2,
        y: y - height / 2,
        width,
        height,
        fill: SHAPE_FILL,
        outline: SHAPE_OUTLINE,
        thickness: SHAPE_THICKNESS,
    }
}

/** A regular polygon's corners, the first at the top, stretched to the box. */
function polygon(sides: number, { x, y, width, height }: FrameBox) {
    const corners = Array.from({ length: sides }, (_, i) => {
        const angle = -Math.PI / 2 + (i * 2 * Math.PI) / sides
        return [Math.cos(angle), Math.sin(angle)] as const
    })
    const xs = corners.map(([cx]) => cx)
    const ys = corners.map(([, cy]) => cy)
    const [left, right] = [Math.min(...xs), Math.max(...xs)]
    const [top, bottom] = [Math.min(...ys), Math.max(...ys)]
    return corners.map(
        ([cx, cy]) =>
            [
                x + ((cx - left) / (right - left)) * width,
                y + ((cy - top) / (bottom - top)) * height,
            ] as const,
    )
}

/** The shape's outline as a path on `ctx`. */
function trace(ctx: CanvasRenderingContext2D, item: SketchShape) {
    const { x, y, width, height } = item
    ctx.beginPath()
    switch (item.shape) {
        case 'circle':
            ctx.ellipse(
                x + width / 2,
                y + height / 2,
                width / 2,
                height / 2,
                0,
                0,
                2 * Math.PI,
            )
            break
        case 'square':
        case 'rectangle':
            ctx.rect(x, y, width, height)
            break
        case 'semi-circle':
            // The flat side at the bottom.
            ctx.ellipse(
                x + width / 2,
                y + height,
                width / 2,
                height,
                0,
                Math.PI,
                2 * Math.PI,
            )
            break
        default: {
            const sides = { triangle: 3, pentagon: 5, hexagon: 6 }[item.shape]
            const corners = polygon(sides, item)
            corners.forEach(([px, py], i) =>
                i ? ctx.lineTo(px, py) : ctx.moveTo(px, py),
            )
        }
    }
    ctx.closePath()
}

/** A shape on the canvas: filled, then outlined (inside its box). */
export function drawShape(
    ctx: CanvasRenderingContext2D,
    item: SketchShape,
    colour: (colour: string) => string,
) {
    ctx.save()
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
    trace(ctx, item)
    ctx.fillStyle = colour(item.fill)
    ctx.fill()
    if (item.thickness > 0) {
        ctx.lineWidth = item.thickness
        ctx.lineJoin = 'round'
        ctx.strokeStyle = colour(item.outline)
        ctx.stroke()
    }
    ctx.restore()
}

/** The top shape at `point` (inside its box), or null. */
export function shapeAt(
    shapes: readonly SketchShape[],
    [px, py]: FramePoint,
): string | null {
    for (const item of shapes.toReversed()) {
        const slack = item.thickness / 2
        if (
            px >= item.x - slack &&
            px <= item.x + item.width + slack &&
            py >= item.y - slack &&
            py <= item.y + item.height + slack
        )
            return item.id
    }
    return null
}

/** The shape (or text) moved by `dx`, `dy`. */
export const movedShape = <T extends { x: number; y: number }>(
    item: T,
    dx: number,
    dy: number,
): T => ({ ...item, x: item.x + dx, y: item.y + dy })

/** The shape with its bottom right corner at `corner`, its top left kept. */
export const resizedShape = (
    item: SketchShape,
    [cx, cy]: FramePoint,
): SketchShape => ({
    ...item,
    width: Math.max(MIN_SIDE, cx - item.x),
    height: Math.max(MIN_SIDE, cy - item.y),
})

const isNumber = (n: unknown): n is number =>
    typeof n === 'number' && Number.isFinite(n)

/** A layer's saved shapes read back: only whole ones. */
export function readShapes(saved: unknown): SketchShape[] {
    if (!Array.isArray(saved)) return []
    return saved.filter(
        (item): item is SketchShape =>
            item &&
            typeof item.id === 'string' &&
            (PAPER_SHAPES as readonly string[]).includes(item.shape) &&
            [item.x, item.y, item.width, item.height, item.thickness].every(
                isNumber,
            ) &&
            typeof item.fill === 'string' &&
            typeof item.outline === 'string',
    )
}
