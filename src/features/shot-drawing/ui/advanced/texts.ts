import { SKETCH_WIDTH, type FramePoint } from './brushes'
import type { FrameBox } from './selection'

/** Storyboard lettering: bold, hand-drawn and comic fonts for sound
 *  effects, shouts and titles. All already loaded by the page
 *  (`index.html`, the speech bubbles' fonts). */
export const LETTERING_FONTS = [
    'Bangers',
    'Permanent Marker',
    'Comic Neue',
    'Oswald',
] as const

/** Plain fonts, for notes, labels and captions. Lato first: the app's own. */
export const PLAIN_FONTS = [
    'Lato',
    'Roboto',
    'Open Sans',
    'Montserrat',
    'Poppins',
    'Nunito',
] as const

export const SKETCH_FONTS = [...LETTERING_FONTS, ...PLAIN_FONTS] as const

export type SketchFont = (typeof SKETCH_FONTS)[number]

/** Regular or bold: the weights the page loads for its fonts. */
export const TEXT_WEIGHTS = [400, 700] as const

export type TextWeight = (typeof TEXT_WEIGHTS)[number]

/**
 * A text put on the frame from Text, on a layer of its own: its words (a
 * line each, at the top left of its box at `x`, `y`), in its font, weight,
 * size (the letters' height, in the frame's units) and colour (a CSS colour
 * or the app's, `var(--…)`). Its box is measured, never kept.
 */
export type SketchText = {
    id: string
    text: string
    font: SketchFont
    weight: TextWeight
    size: number
    colour: string
    x: number
    y: number
}

/** A new text's look: big enough to read on the frame, in ink. */
export const TEXT_SIZE = 96
export const TEXT_COLOUR = 'var(--ink)'
/** The smallest and biggest the letters are sized to. */
export const MIN_TEXT_SIZE = 12
export const MAX_TEXT_SIZE = 400
/** A line's height, by the letters' size. */
const LINE_HEIGHT = 1.2

/** A text drawn or picked on the frame is a text, not a paper shape. */
export const isText = (item: object): item is SketchText => 'text' in item

/** The canvas font for a text. */
export const textFont = (item: Pick<SketchText, 'font' | 'weight' | 'size'>) =>
    `${item.weight} ${item.size}px "${item.font}", sans-serif`

/** The fonts loaded, as the page only loads one once it's used; done
 *  whether or not they could be. */
export async function loadFonts(fonts: Iterable<string>): Promise<void> {
    if (!('fonts' in document)) return
    await Promise.all(
        [...new Set(fonts)].map((font) =>
            document.fonts.load(font).catch(() => []),
        ),
    )
}

/** How wide a text's lines may be: to the frame's right edge, a word
 *  wide at least. */
export const wrapWidth = (item: Pick<SketchText, 'size' | 'x'>) =>
    Math.max(item.size, SKETCH_WIDTH - item.x)

/** A text's lines as drawn: its own, each broken where it reaches the
 *  frame's right edge (`wrapWidth`), between words, or inside a word too
 *  long for a line, as the typing box on the frame breaks them. */
function linesOf(item: SketchText): string[] {
    const max = wrapWidth(item)
    return item.text.split('\n').flatMap((line) => {
        if (widthOf(item, line) <= max) return [line]
        const lines: string[] = []
        let current = ''
        // Each word with the spaces after it.
        for (const word of line.split(/(?<= )(?=\S)/)) {
            if (widthOf(item, (current + word).trimEnd()) <= max) {
                current += word
                continue
            }
            if (current) lines.push(current.trimEnd())
            current = ''
            for (const letter of word) {
                if (
                    current &&
                    widthOf(item, (current + letter).trimEnd()) > max
                ) {
                    lines.push(current)
                    current = ''
                }
                current += letter
            }
        }
        lines.push(current)
        return lines
    })
}

let measurer: CanvasRenderingContext2D | null | undefined

/** How wide a line is in the text's font; guessed where there's no canvas
 *  to measure it on. */
function widthOf(item: SketchText, line: string): number {
    measurer ??= document.createElement('canvas').getContext('2d')
    if (!measurer?.measureText) return line.length * item.size * 0.55
    measurer.font = textFont(item)
    return measurer.measureText(line).width
}

/** The text's box on the frame: as wide as its longest line (broken at
 *  the frame's edge), a line high for each; a word wide at least, so an
 *  empty one can still be picked. */
export function textBox(item: SketchText): FrameBox {
    const lines = linesOf(item)
    return {
        x: item.x,
        y: item.y,
        width: Math.max(item.size, ...lines.map((l) => widthOf(item, l))),
        height: lines.length * item.size * LINE_HEIGHT,
    }
}

/** A new text in `font`, its middle at `at`. */
export function newText(
    font: SketchFont,
    text: string,
    [x, y]: FramePoint,
): SketchText {
    const added: SketchText = {
        id: crypto.randomUUID(),
        text,
        font,
        weight: 700,
        size: TEXT_SIZE,
        colour: TEXT_COLOUR,
        x,
        y,
    }
    const { width, height } = textBox(added)
    return { ...added, x: x - width / 2, y: y - height / 2 }
}

/** A text on the canvas, a line under another. */
export function drawText(
    ctx: CanvasRenderingContext2D,
    item: SketchText,
    colour: (colour: string) => string,
) {
    ctx.save()
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
    ctx.font = textFont(item)
    ctx.textBaseline = 'top'
    ctx.fillStyle = colour(item.colour)
    linesOf(item).forEach((line, i) =>
        ctx.fillText(
            line,
            item.x,
            // The line's extra height shared above and below it.
            item.y + (i + (LINE_HEIGHT - 1) / 2) * item.size * LINE_HEIGHT,
        ),
    )
    ctx.restore()
}

/** The top text at `point` (inside its box), or null. */
export function textAt(
    texts: readonly SketchText[],
    [px, py]: FramePoint,
): SketchText | null {
    for (const item of texts.toReversed()) {
        const { x, y, width, height } = textBox(item)
        if (px >= x && px <= x + width && py >= y && py <= y + height)
            return item
    }
    return null
}

/** The text with the bottom right corner of its box at `corner`, its top
 *  left kept: its letters scaled, keeping their proportions. */
export function scaledText(item: SketchText, [cx, cy]: FramePoint): SketchText {
    const box = textBox(item)
    const k = Math.max((cx - item.x) / box.width, (cy - item.y) / box.height)
    return {
        ...item,
        size: Math.round(
            Math.min(MAX_TEXT_SIZE, Math.max(MIN_TEXT_SIZE, item.size * k)),
        ),
    }
}

/** A layer's saved texts read back: only whole ones, in known fonts. */
export function readTexts(saved: unknown): SketchText[] {
    if (!Array.isArray(saved)) return []
    return saved.filter(
        (item): item is SketchText =>
            item &&
            typeof item.id === 'string' &&
            typeof item.text === 'string' &&
            (SKETCH_FONTS as readonly string[]).includes(item.font) &&
            (TEXT_WEIGHTS as readonly number[]).includes(item.weight) &&
            [item.size, item.x, item.y].every(
                (n) => typeof n === 'number' && Number.isFinite(n),
            ) &&
            typeof item.colour === 'string',
    )
}
