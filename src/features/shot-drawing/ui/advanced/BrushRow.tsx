import { useTranslation } from 'react-i18next'
import { PzazIconButton } from '@/shared/ui'

import type { BrushId } from './brushes'
import { BrushPicture } from './BrushPicture'

/** Draw a shot's brush names, also their buttons' names. */
export function useBrushNames(): Record<BrushId, string> {
    const { t } = useTranslation('draw')
    return {
        fineliner: t('drawShot.brushes.fineliner', 'Fineliner'),
        'fountain-pen': t('drawShot.brushes.fountainPen', 'Fountain pen'),
        'graphite-pencil': t(
            'drawShot.brushes.graphitePencil',
            'Graphite pencil',
        ),
        'sketch-pencil': t('drawShot.brushes.sketchPencil', 'Sketch pencil'),
        'felt-tip-marker': t(
            'drawShot.brushes.feltTipMarker',
            'Felt-tip marker',
        ),
        'round-paintbrush': t(
            'drawShot.brushes.roundPaintbrush',
            'Round paintbrush',
        ),
        'bevel-eraser': t('drawShot.brushes.bevelEraser', 'Bevel eraser'),
    }
}

/** The brushes as the bar shows them, left to right; keys 1 to 7 follow it. */
/** A brush's picture sliding out of the bar: low at rest, partway when
 *  pointed at, all the way when in use. Its button hides what's below the
 *  bar's bottom edge. */
const SLIDE =
    'translate-y-10 group-hover:translate-y-5 group-aria-pressed:translate-y-1 motion-safe:transition-[translate] motion-safe:duration-200 motion-safe:ease-out'

export const BRUSH_ORDER: readonly BrushId[] = [
    'graphite-pencil',
    'sketch-pencil',
    'round-paintbrush',
    'fineliner',
    'fountain-pen',
    'felt-tip-marker',
    'bevel-eraser',
]

/**
 * The seven brushes side by side, each its own picture coming up out of the
 * bar, its foot hidden inside it; the one in use comes furthest out, with a
 * soft glow behind it, and one pointed at comes partway. Its name shows when
 * pointed at (keys 1 to 7 pick them too).
 */
export function BrushRow({
    brush,
    onPick,
}: {
    /** The brush in use; none while another tool is. */
    brush: BrushId | null
    onPick: (brush: BrushId) => void
}) {
    const { t } = useTranslation('draw')
    const names = useBrushNames()
    return (
        <div
            role="toolbar"
            aria-label={t('drawShot.brushes.label', 'Brushes')}
            className="flex h-full items-end gap-1"
        >
            {BRUSH_ORDER.map((id) => (
                <PzazIconButton
                    key={id}
                    label={names[id]}
                    pressed={id === brush}
                    onClick={() => onPick(id)}
                    className="group relative h-36 w-20 -mx-3 justify-center items-end overflow-hidden rounded-none bg-transparent p-0 hover:bg-transparent aria-pressed:bg-transparent"
                >
                    <BrushPicture
                        brush={id}
                        glow={id === brush}
                        className={`relative h-32 ${SLIDE}`}
                    />
                </PzazIconButton>
            ))}
        </div>
    )
}
