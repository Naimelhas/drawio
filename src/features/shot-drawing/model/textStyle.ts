import type { TextAlign, TextStroke, TextStyle } from './types'

/** Text design's fonts: the ones speech bubbles offer, already loaded by the
 *  page (`index.html`), so no font service is asked for more. Lato first:
 *  the app's own, what a text without a font is drawn in. */
export const TEXT_FONTS = [
    'Lato',
    'Comic Neue',
    'Roboto',
    'Open Sans',
    'Montserrat',
    'Poppins',
    'Nunito',
    'Oswald',
    'Bangers',
    'Permanent Marker',
] as const

export const TEXT_ALIGNS: readonly TextAlign[] = ['left', 'center', 'right']

/** Bold unless set otherwise: Draw's texts always were. */
export const isBold = (style: TextStyle): boolean => style.bold ?? true

/** The canvas font for a text: its own, else the page's. */
export function textFont(s: TextStyle & { size: number }): string {
    const family = s.font
        ? `"${s.font}", sans-serif`
        : getComputedStyle(document.body).fontFamily || 'sans-serif'
    return `${s.italic ? 'italic ' : ''}${isBold(s) ? 700 : 400} ${s.size}px ${family}`
}

/** Black around a light text, white around a dark one. */
export function outlineColour(color: string): string {
    const hex = /^#([0-9a-f]{6})$/i.exec(color)?.[1]
    if (!hex) return color === 'white' ? 'black' : 'white'
    const [r, g, b] = [0, 2, 4].map((at) => parseInt(hex.slice(at, at + 2), 16))
    return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? 'black' : 'white'
}

/** The outline's width: a little of the letters' size. */
export const outlineWidth = (size: number): number => Math.max(2, size / 8)

/** What's kept of a stored text's look: known fonts and alignments only. */
export function readTextStyle(s: Record<string, unknown>): TextStyle {
    const style: TextStyle = {}
    if (typeof s.font === 'string' && TEXT_FONTS.some((f) => f === s.font))
        style.font = s.font
    if (typeof s.bold === 'boolean') style.bold = s.bold
    if (typeof s.italic === 'boolean') style.italic = s.italic
    if (TEXT_ALIGNS.some((a) => a === s.align))
        style.align = s.align as TextAlign
    if (typeof s.outline === 'boolean') style.outline = s.outline
    return style
}

/** A text's look, for its options: what it has, else Draw's. */
export const styleOf = (s: TextStroke): TextStyle => ({
    font: s.font,
    bold: s.bold,
    italic: s.italic,
    align: s.align,
    outline: s.outline,
})
