import { isBlankPanel, normalizeSequence } from '../model/model'

import {
    asEditedPicture,
    drawnOnTop,
    readEditedPicture,
    type EditCovers,
} from './editedLayers'
import { panelOverlay } from './pictures'

/** The shot page's Text design layer's layer in the drawing (its id is the
 *  built-in layer's, `textdesign`): text only, drawn as that layer, not as
 *  Draw. Made the first time it's drawn on. */
export const TEXT_DESIGN_KEY = 'textdesign'

/** Freedraw's layers that belong to a layer added on the shot page (their id
 *  is its key) or to Text design: drawn as that layer, not as Draw. */
export const isAddedLayerKey = (id: string) =>
    id.startsWith('sl-') || id === TEXT_DESIGN_KEY

/** A shot's saved Freedraw drawing, see-through, as the picture to lay over
 *  the render; null when it has none or it's blank. Its first panel, the one
 *  Save to board puts on the board. Draw is its own layers; `only` is the
 *  added drawing layer (or one of Draw's own layers) of that key; `shown`
 *  draws it even while its eye hides it (a layer's own preview). `edited`:
 *  Draw & edit's pictures of drawing layers (layer id -> link), drawn over
 *  the whole frame in place of the lines each was made from (`covers`), the
 *  lines drawn after it on top. */
export async function drawingOverlay(
    drawing: unknown,
    only?: string,
    shown = false,
    edited: Record<string, string> = {},
    covers: EditCovers = {},
): Promise<string | null> {
    const sequence = normalizeSequence(drawing)
    const first = sequence?.shots[0]?.panels[0]
    if (!sequence || !first) return null
    const layers = first.layers
        .filter((layer) =>
            only ? layer.id === only : !isAddedLayerKey(layer.id),
        )
        .map((layer) => (shown ? { ...layer, visible: true } : layer))
    // One edited layer with nothing drawn on it since: its edit as it is.
    const [alone] = layers
    if (
        only &&
        alone?.visible &&
        edited[alone.id] &&
        drawnOnTop(alone, covers[alone.id]).length === 0
    )
        return edited[alone.id]
    const panel = {
        ...first,
        layers: await Promise.all(
            layers.map((layer) =>
                edited[layer.id] && layer.visible
                    ? // An edit that can't be read shows the lines instead.
                      readEditedPicture(edited[layer.id]).then(
                          (src) =>
                              asEditedPicture(
                                  layer,
                                  src,
                                  sequence.aspect,
                                  covers[layer.id],
                              ),
                          () => layer,
                      )
                    : layer,
            ),
        ),
    }
    if (isBlankPanel(panel)) return null
    return panelOverlay(panel, sequence.aspect)
}
