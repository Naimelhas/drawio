import type { SketchStroke } from '../../engine/brushes'
import { readShapes, type SketchShape } from './shapes'
import { readTexts, type SketchText } from './texts'

export { BRUSHES, type BrushId, type SketchStroke } from '../../engine/brushes'

/** A layer of the sketch, drawn on by itself (the eraser rubs out only its
 *  own lines). */
export type SketchLayer = {
    id: string
    name: string
    visible: boolean
    locked: boolean
    /** 0 to 1. */
    opacity: number
    strokes: SketchStroke[]
    /** Shapes put on from Paper shapes, under its lines, bottom to top
     *  (none in sketches from before them). */
    shapes?: SketchShape[]
    /** Texts put on from Text, over its lines, bottom to top (each new
     *  one on a layer of its own; none in sketches from before them). */
    texts?: SketchText[]
}

/** A point on the frame, in its own units. */
export type FramePoint = [number, number]

/** What a shot's sketch file holds. */
export type Sketch = {
    version: 2
    /** Bottom to top. */
    layers: SketchLayer[]
    /** The shot's current picture under the layers, a faint guide: shown or
     *  hidden, and how faint (0 to 1). */
    picture: { visible: boolean; opacity: number }
    /** The perspective grid's two vanishing points. */
    vanishing: [FramePoint, FramePoint]
    /** What's pinned beside the frame to draw from, never part of the
     *  shot's picture: a picture (a data URL), and or the script line. */
    reference: SketchReference
}

export type SketchReference = { picture?: string; scriptLine: boolean }

/** The widescreen frame drawn on. */
export const SKETCH_WIDTH = 1600
export const SKETCH_HEIGHT = 900

/** The vanishing points to start with: on a horizon a third of the way
 *  down, at either side of the frame. */
export const DEFAULT_VANISHING: [FramePoint, FramePoint] = [
    [160, 300],
    [1440, 300],
]

/** How faint the shot's picture starts, under the drawing. */
export const PICTURE_OPACITY = 0.3

export const newLayer = (name: string): SketchLayer => ({
    id: crypto.randomUUID(),
    name,
    visible: true,
    locked: false,
    opacity: 1,
    strokes: [],
})

export const emptySketch = (layerName: string): Sketch => ({
    version: 2,
    layers: [newLayer(layerName)],
    picture: { visible: true, opacity: PICTURE_OPACITY },
    vanishing: DEFAULT_VANISHING,
    reference: { scriptLine: false },
})

const isPoint = (p: unknown): p is FramePoint =>
    Array.isArray(p) &&
    p.length === 2 &&
    p.every((n) => typeof n === 'number' && Number.isFinite(n))

/** A saved sketch read back; a blank one for anything that isn't one. A
 *  sketch from before layers is one layer named `layerName`. */
export function readSketch(saved: unknown, layerName: string): Sketch {
    const s = (saved ?? {}) as Partial<Sketch> & { strokes?: unknown }
    const blank = emptySketch(layerName)
    const layers = Array.isArray(s.layers)
        ? (s.layers as SketchLayer[])
              .filter(
                  (l) =>
                      l && typeof l.id === 'string' && Array.isArray(l.strokes),
              )
              .map((l) => ({
                  ...l,
                  ...(l.shapes === undefined
                      ? {}
                      : { shapes: readShapes(l.shapes) }),
                  ...(l.texts === undefined
                      ? {}
                      : { texts: readTexts(l.texts) }),
              }))
        : Array.isArray(s.strokes)
          ? [
                {
                    ...blank.layers[0],
                    strokes: s.strokes as SketchStroke[],
                },
            ]
          : []
    const vanishing = s.vanishing
    const reference = (s.reference ?? {}) as Partial<SketchReference>
    const opacity = s.picture?.opacity
    return {
        version: 2,
        layers: layers.length ? layers : blank.layers,
        picture: {
            visible:
                typeof s.picture?.visible === 'boolean'
                    ? s.picture.visible
                    : true,
            // Sketches from before it was a guide start faint too.
            opacity:
                typeof opacity === 'number' && opacity >= 0 && opacity <= 1
                    ? opacity
                    : PICTURE_OPACITY,
        },
        vanishing:
            Array.isArray(vanishing) &&
            isPoint(vanishing[0]) &&
            isPoint(vanishing[1])
                ? [vanishing[0], vanishing[1]]
                : DEFAULT_VANISHING,
        reference: {
            ...(typeof reference.picture === 'string' &&
            reference.picture.startsWith('data:image/')
                ? { picture: reference.picture }
                : {}),
            scriptLine: reference.scriptLine === true,
        },
    }
}
