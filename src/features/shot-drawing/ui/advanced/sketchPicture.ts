import { drawBrushStroke } from '../../engine/brushes'
import { SKETCH_HEIGHT, SKETCH_WIDTH, type Sketch } from './brushes'
import { drawShape } from './shapes'
import { drawText, loadFonts, textFont } from './texts'
import { canvasColour } from './SketchCanvas'

/** The picture's name, until it's downloaded under the day's. */
export const SKETCH_PICTURE_NAME = 'drawio.png'

/**
 * What's drawn, as a PNG of the widescreen frame: the shown layers, at their
 * opacity, on white. Hidden layers, the guides and the reference never go
 * out.
 */
export async function sketchPicture(sketch: Sketch): Promise<File> {
    const canvas = document.createElement('canvas')
    canvas.width = SKETCH_WIDTH
    canvas.height = SKETCH_HEIGHT
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error("The sketch couldn't be made into a picture")
    // The texts' fonts loaded first, or they'd go out in another.
    await loadFonts(
        sketch.layers.flatMap((layer) => (layer.texts ?? []).map(textFont)),
    )
    const style = getComputedStyle(document.documentElement)
    ctx.fillStyle = style.getPropertyValue('--white').trim()
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    // Each layer by itself (the eraser rubs out only its own lines), then
    // laid on at its opacity.
    for (const layer of sketch.layers) {
        if (
            !layer.visible ||
            !(
                layer.strokes.length ||
                layer.shapes?.length ||
                layer.texts?.length
            )
        )
            continue
        const own = document.createElement('canvas')
        own.width = canvas.width
        own.height = canvas.height
        const c = own.getContext('2d')
        if (!c) continue
        // Its shapes first, its lines over them, its texts on top, as on
        // the screen.
        for (const item of layer.shapes ?? [])
            drawShape(c, item, (colour) => canvasColour(style, colour))
        for (const stroke of layer.strokes)
            drawBrushStroke(c, stroke, canvasColour(style, stroke.colour))
        for (const item of layer.texts ?? [])
            drawText(c, item, (colour) => canvasColour(style, colour))
        ctx.globalAlpha = layer.opacity
        ctx.drawImage(own, 0, 0)
        ctx.globalAlpha = 1
    }
    const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, 'image/png'),
    )
    if (!blob) throw new Error("The sketch couldn't be made into a picture")
    return new File([blob], SKETCH_PICTURE_NAME, { type: 'image/png' })
}
