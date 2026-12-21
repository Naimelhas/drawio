import bevelEraser from '@/assets/drawing-tools/bevel-eraser.png'
import feltTipMarker from '@/assets/drawing-tools/felt-tip-marker.png'
import fineliner from '@/assets/drawing-tools/fineliner.png'
import fountainPen from '@/assets/drawing-tools/fountain-pen.png'
import graphitePencil from '@/assets/drawing-tools/graphite-pencil.png'
import roundPaintbrush from '@/assets/drawing-tools/round-paintbrush.png'
import sketchPencil from '@/assets/drawing-tools/sketch-pencil.png'

import type { BrushId } from './brushes'

const PICTURES: Record<BrushId, string> = {
    fineliner,
    'fountain-pen': fountainPen,
    'graphite-pencil': graphitePencil,
    'sketch-pencil': sketchPencil,
    'felt-tip-marker': feltTipMarker,
    'round-paintbrush': roundPaintbrush,
    'bevel-eraser': bevelEraser,
}

/**
 * A brush's own picture on the brush row: the tool standing up, its head at
 * the top (the drawing tools' pictures, 96 × 256, turned upside down so
 * the tip points up and the body stands in the bar). The caller sets its
 * height; the width follows. `glow`: a soft purple shadow in the picture's
 * own shape behind it (the brush in use).
 */
export function BrushPicture({
    brush,
    className = 'h-28',
    glow = false,
}: {
    brush: BrushId
    className?: string
    glow?: boolean
}) {
    return (
        <span className={`inline-flex shrink-0 ${className}`}>
            {glow && (
                // Blurred around the shape: a mask on the same element
                // would cut the blur's soft edge off again.
                <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rotate-180 scale-105 opacity-50 blur-md"
                >
                    <span
                        style={{
                            maskImage: `url(${PICTURES[brush]})`,
                            maskSize: '100% 100%',
                        }}
                        className="absolute inset-0 bg-purple"
                    />
                </span>
            )}
            <img
                src={PICTURES[brush]}
                alt=""
                aria-hidden
                draggable={false}
                className="relative h-full w-auto shrink-0 rotate-180 select-none"
            />
        </span>
    )
}
