import type { KeyboardEvent, PointerEvent } from 'react'
import { useTranslation } from 'react-i18next'

import type { SketchGuides } from '../../model/sketchGuides'
import { SKETCH_HEIGHT, SKETCH_WIDTH, type FramePoint } from './brushes'

const W = SKETCH_WIDTH
const H = SKETCH_HEIGHT

/** Lines fanning out from each vanishing point, across the whole frame. */
const RAYS = 18
const RAY_LENGTH = 4 * W

/** The two vanishing points, by name. */
const VANISHING_POINTS = ['first', 'second'] as const
/** Each ray, by name (its angle). */
const RAY_NAMES = Array.from(
    { length: RAYS },
    (_, i) => `${(i * 360) / RAYS}deg`,
)

/** The safe frames: action safe, then title safe. */
const SAFE = [0.93, 0.9]

/** How far an arrow key moves a vanishing point (with Shift, further). */
const NUDGE = 10

/** The perspective grid's lines from one vanishing point. */
export function perspectiveRays([x, y]: FramePoint): [number, number][] {
    return Array.from({ length: RAYS }, (_, i) => {
        const angle = (i / RAYS) * Math.PI * 2
        return [
            x + Math.cos(angle) * RAY_LENGTH,
            y + Math.sin(angle) * RAY_LENGTH,
        ]
    })
}

/**
 * The guides over the drawing, never part of it: the rule of thirds, the
 * safe frames, and the perspective grid (its horizon through the two
 * vanishing points, lines fanning from each; the points are dragged, or
 * moved with the arrow keys).
 */
export function GuidesOverlay({
    guides,
    vanishing,
    onGrabVanishing,
    onNudgeVanishing,
}: {
    guides: SketchGuides
    vanishing: [FramePoint, FramePoint]
    onGrabVanishing: (index: 0 | 1, event: PointerEvent) => void
    onNudgeVanishing: (points: [FramePoint, FramePoint]) => void
}) {
    const { t } = useTranslation('draw')
    const [a, b] = vanishing
    // The horizon, through both points, out to the frame's edges and past.
    const angle = Math.atan2(b[1] - a[1], b[0] - a[0])
    const reach = [Math.cos(angle) * RAY_LENGTH, Math.sin(angle) * RAY_LENGTH]

    const nudge = (index: 0 | 1, event: KeyboardEvent) => {
        const step = event.shiftKey ? NUDGE * 5 : NUDGE
        const by = {
            ArrowLeft: [-step, 0],
            ArrowRight: [step, 0],
            ArrowUp: [0, -step],
            ArrowDown: [0, step],
        }[event.key]
        if (!by) return
        event.preventDefault()
        event.stopPropagation()
        const next: [FramePoint, FramePoint] = [...vanishing]
        next[index] = [vanishing[index][0] + by[0], vanishing[index][1] + by[1]]
        onNudgeVanishing(next)
    }

    return (
        <svg
            viewBox={`0 0 ${W} ${H}`}
            className="pointer-events-none absolute inset-0 size-full overflow-visible fill-none stroke-purple"
            aria-hidden={!guides.perspective || undefined}
        >
            {guides.thirds && (
                <g data-guide="thirds" opacity={0.5}>
                    {[1 / 3, 2 / 3].map((k) => (
                        <g key={k}>
                            <line
                                x1={W * k}
                                y1={0}
                                x2={W * k}
                                y2={H}
                                vectorEffect="non-scaling-stroke"
                            />
                            <line
                                x1={0}
                                y1={H * k}
                                x2={W}
                                y2={H * k}
                                vectorEffect="non-scaling-stroke"
                            />
                        </g>
                    ))}
                </g>
            )}
            {guides.safe && (
                <g data-guide="safe" strokeDasharray="8 6" opacity={0.6}>
                    {SAFE.map((k) => (
                        <rect
                            key={k}
                            x={(W * (1 - k)) / 2}
                            y={(H * (1 - k)) / 2}
                            width={W * k}
                            height={H * k}
                            vectorEffect="non-scaling-stroke"
                        />
                    ))}
                </g>
            )}
            {guides.perspective && (
                <g data-guide="perspective">
                    <g opacity={0.3}>
                        {VANISHING_POINTS.map((which, i) =>
                            perspectiveRays(vanishing[i]).map(([x, y], ray) => (
                                <line
                                    key={`${which}-${RAY_NAMES[ray]}`}
                                    x1={vanishing[i][0]}
                                    y1={vanishing[i][1]}
                                    x2={x}
                                    y2={y}
                                    vectorEffect="non-scaling-stroke"
                                />
                            )),
                        )}
                    </g>
                    <line
                        x1={a[0] - reach[0]}
                        y1={a[1] - reach[1]}
                        x2={b[0] + reach[0]}
                        y2={b[1] + reach[1]}
                        strokeWidth={2}
                        opacity={0.6}
                        vectorEffect="non-scaling-stroke"
                    />
                    {VANISHING_POINTS.map((which, i) => (
                        <circle
                            key={which}
                            role="button"
                            tabIndex={0}
                            aria-label={t(
                                'drawShot.guides.vanishingPoint',
                                'Vanishing point {{n}}: drag, or move with the arrow keys',
                                { n: i + 1 },
                            )}
                            cx={vanishing[i][0]}
                            cy={vanishing[i][1]}
                            r={14}
                            strokeWidth={2}
                            className="pointer-events-auto cursor-move fill-white focus-visible:stroke-pink focus-visible:outline-none"
                            onPointerDown={(event) =>
                                onGrabVanishing(i as 0 | 1, event)
                            }
                            onKeyDown={(event) => nudge(i as 0 | 1, event)}
                        />
                    ))}
                </g>
            )}
        </svg>
    )
}
