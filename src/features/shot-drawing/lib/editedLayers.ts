import { frameSize } from '../model/model'
import type { Aspect, Layer, Shot, Stroke } from '../model/types'

/**
 * Drawing layers edited with Draw & edit (an added Drawing layer's edit, or
 * one of Draw's own layers'): their edit is a picture kept beside the
 * drawing, never in it. Draw shows that picture in place of the lines it
 * was made from, which it saves as they were; new lines go on top of it.
 */

/** Edited layers' pictures: layer id -> picture. */
export type EditedPictures = Readonly<Record<string, string>>

/** The lines each edit was made from, hidden under it: layer id -> their
 *  ids. An edit missing here (made before they were kept) hides them all. */
export type EditCovers = Readonly<Record<string, readonly string[] | null>>

/** The edit's id among a layer's strokes. */
const editId = (layerId: string) => `edit-${layerId}`

/** The edit's picture among a shown layer's strokes: never picked, moved,
 *  cleared or saved. */
export const isEditPicture = (stroke: Stroke) =>
    stroke.t === 'image' && stroke.id.startsWith('edit-')

/** The lines of `layer` drawn after its edit, which show on top of it: the
 *  ones not among `covers`, the lines it was made from. None without
 *  `covers`: then the edit hides every line. */
export const drawnOnTop = (
    layer: Layer,
    covers: readonly string[] | null | undefined,
) => (covers ? layer.strokes.filter((one) => !covers.includes(one.id)) : [])

/** `layer` drawn as the picture `src` over the whole frame, in place of the
 *  lines it was made from (`covers`, all of them without it); the lines
 *  drawn after it stay on top. */
export function asEditedPicture(
    layer: Layer,
    src: string,
    aspect: Aspect,
    covers?: readonly string[] | null,
): Layer {
    const { w, h } = frameSize(aspect)
    return {
        ...layer,
        strokes: [
            {
                id: editId(layer.id),
                t: 'image',
                src,
                color: '',
                size: 0,
                opacity: 1,
                pts: [
                    [-w / 2, -h / 2],
                    [w / 2, h / 2],
                ],
            },
            ...drawnOnTop(layer, covers),
        ],
    }
}

/** The picture at `url`, read into the page (so a picture made from the
 *  drawing can be saved). */
export async function readEditedPicture(url: string): Promise<string> {
    const response = await fetch(url)
    if (!response.ok) throw new Error(`Edit not read: ${response.status}`)
    return dataUrl(await response.blob())
}

/** The edits' pictures, read into the page; one that can't be read is left
 *  out, so its layer shows its lines. */
export async function readEditedPictures(
    edits: Readonly<Record<string, string>>,
): Promise<EditedPictures> {
    const read = await Promise.all(
        Object.entries(edits).map(async ([id, url]) => {
            try {
                return [[id, await readEditedPicture(url)] as const]
            } catch {
                return []
            }
        }),
    )
    return Object.fromEntries(read.flat())
}

/** `shot` as Draw shows it: each `edited` layer of its first panel shows
 *  its picture in place of the lines it covers (`covers`), the lines drawn
 *  after it on top (its lines while it has no picture read). A new shot:
 *  `shot`, the lines kept and saved, is left as it is. The same object when
 *  none is edited. */
export function showEdited(
    shot: Shot,
    edited: readonly string[],
    pictures: EditedPictures,
    aspect: Aspect,
    covers: EditCovers = {},
): Shot {
    const [first, ...rest] = shot.panels
    if (!first || !first.layers.some((layer) => edited.includes(layer.id)))
        return shot
    const layers = first.layers.map((layer) => {
        if (!edited.includes(layer.id)) return layer
        const picture = pictures[layer.id]
        return picture
            ? asEditedPicture(layer, picture, aspect, covers[layer.id])
            : layer
    })
    return { ...shot, panels: [{ ...first, layers }, ...rest] }
}

/** `shown`, a layer as Draw shows it (`asEditedPicture`) and drawn on, as
 *  it's saved: without the edit's picture, the lines it covers (`covers`,
 *  of `original`, the layer as saved) back under the lines on top, as they
 *  were. A layer not showing an edit is saved as it is. */
export function fromShown(
    shown: Layer,
    original: Layer,
    covers: readonly string[] | null | undefined,
): Layer {
    if (!shown.strokes.some(isEditPicture)) return shown
    const onTop = new Set(drawnOnTop(original, covers).map((one) => one.id))
    return {
        ...shown,
        strokes: [
            ...original.strokes.filter((one) => !onTop.has(one.id)),
            ...shown.strokes.filter((one) => !isEditPicture(one)),
        ],
    }
}

const dataUrl = (blob: Blob) =>
    new Promise<string>((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result as string)
        reader.onerror = () => reject(reader.error)
        reader.readAsDataURL(blob)
    })
