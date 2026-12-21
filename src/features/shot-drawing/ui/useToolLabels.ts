import { useTranslation } from 'react-i18next'

import { OLD_LAYER_NAMES } from '../model/addedLayers'
import type { ToolId } from '../model/types'

export function useToolLabels(): Record<ToolId, string> {
    const { t } = useTranslation('draw')
    return {
        pencil: t('tools.pencil', 'Pencil'),
        brush: t('tools.brush', 'Brush'),
        eraser: t('tools.eraser', 'Eraser'),
        line: t('tools.line', 'Line'),
        rect: t('tools.rect', 'Rectangle'),
        ellipse: t('tools.ellipse', 'Ellipse'),
        arrow: t('tools.arrow', 'Arrow'),
        text: t('tools.text', 'Text'),
        figure: t('tools.figure', 'Figure'),
        select: t('tools.select', 'Select'),
        eyedrop: t('tools.eyedrop', 'Pick a colour'),
        hand: t('tools.hand', 'Move the view'),
        rotate: t('tools.rotate', 'Turn the view'),
        zoom: t('tools.zoom', 'Zoom'),
    }
}

/** What a new panel's layers are called, bottom to top. */
export function useLayerNames(): string[] {
    const { t } = useTranslation('draw')
    return [t('layers.names.first', 'Layer 1')]
}

/** What new drawings' layers used to be called, in English and as
 *  translated: the empty ones are tidied away (`withoutEmptyDefaults`). */
export function useOldLayerNames(): string[] {
    const { t } = useTranslation('draw')
    return [
        ...OLD_LAYER_NAMES,
        t('layers.names.background', 'Background'),
        t('layers.names.layout', 'Layout'),
        t('layers.names.characters', 'Characters'),
        t('layers.names.rough', 'Rough'),
        t('layers.names.effects', 'FX & arrows'),
    ]
}
