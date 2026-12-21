import { isAddedLayerKey, TEXT_DESIGN_KEY } from '../lib/overlay'
import { newLayer } from './model'
import type { Layer, Panel, Shot } from './types'

/** The layers a new drawing started with before it started with Layer 1,
 *  bottom to top. */
export const OLD_LAYER_NAMES = [
    'Background',
    'Layout',
    'Characters',
    'Rough',
    'FX & arrows',
]

/** `shot` with the drawing layers added on its page (`added`, oldest first)
 *  in each panel: a missing one on top, named as there; the ones deleted
 *  there gone, with what was drawn on them. Text design's layer stays: it's
 *  the shot's for good. The same object when nothing changes, so the shot
 *  doesn't count as changed. */
export function withAddedLayers(
    shot: Shot,
    added: readonly { id: string; name: string }[] = [],
): Shot {
    const names = new Map(added.map((layer) => [layer.id, layer.name]))
    let changed = false
    const panels = shot.panels.map((panel) => {
        const have = new Set(panel.layers.map((layer) => layer.id))
        const layers = panel.layers.flatMap((layer) => {
            if (!isAddedLayerKey(layer.id) || layer.id === TEXT_DESIGN_KEY)
                return [layer]
            const name = names.get(layer.id)
            if (name === undefined) return []
            return [name === layer.name ? layer : { ...layer, name }]
        })
        for (const layer of added)
            if (!have.has(layer.id))
                layers.push({ ...newLayer(layer.name), id: layer.id })
        const same =
            layers.length === panel.layers.length &&
            layers.every((layer, index) => layer === panel.layers[index])
        if (same) return panel
        changed = true
        return { ...panel, layers }
    })
    return changed ? { ...shot, panels } : shot
}

/** Where the shot page's Draw layer draws in a panel, and the layer
 *  Freedraw opens on: the top one of Freedraw's own layers (not an added
 *  layer's); -1 when there's none to draw on. */
export function drawLayerIndex(panel: Panel): number {
    return panel.layers.findLastIndex((layer) => !isAddedLayerKey(layer.id))
}

/** `shot` with a layer for Draw in its first panel: a new one, called
 *  `name`, over Freedraw's own layers when it has none. The same object
 *  when it already has one. */
export function withDrawLayer(shot: Shot, name: string): Shot {
    const [first, ...rest] = shot.panels
    if (!first || drawLayerIndex(first) >= 0) return shot
    const at =
        first.layers.findLastIndex((layer) => !isAddedLayerKey(layer.id)) + 1
    const layers = [...first.layers]
    layers.splice(at, 0, newLayer(name))
    return { ...shot, panels: [{ ...first, layers }, ...rest] }
}

/** `shot` without the layers new drawings used to start with that have
 *  nothing on them: own layers (not added ones) still called one of
 *  `oldNames`, with nothing on them (no strokes, or only rubbing out,
 *  which has nothing there to rub out). Layers with drawing on them, renamed or added
 *  ones stay. A panel left without a layer of its own gets one, `firstName`
 *  (with the top removed one's id). The same object when nothing goes. */
export function withoutEmptyDefaults(
    shot: Shot,
    oldNames: readonly string[],
    firstName: string,
): Shot {
    const old = new Set(oldNames)
    const empty = (layer: Layer) =>
        !isAddedLayerKey(layer.id) &&
        old.has(layer.name) &&
        layer.strokes.every((stroke) => stroke.t === 'eraser')
    let changed = false
    const panels = shot.panels.map((panel) => {
        const removed = panel.layers.filter(empty)
        if (removed.length === 0) return panel
        changed = true
        const layers = panel.layers.filter((layer) => !empty(layer))
        if (!layers.some((layer) => !isAddedLayerKey(layer.id))) {
            const top = removed[removed.length - 1]
            const at = panel.layers
                .slice(0, panel.layers.indexOf(top))
                .filter((layer) => !empty(layer)).length
            layers.splice(at, 0, { ...newLayer(firstName), id: top.id })
        }
        return { ...panel, layers }
    })
    return changed ? { ...shot, panels } : shot
}
