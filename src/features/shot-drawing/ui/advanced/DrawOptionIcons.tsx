import {
    CircleIcon,
    ImageIcon,
    PaintBrushIcon,
    PushPinIcon,
    SquareIcon,
    TextTIcon,
    TriangleIcon,
} from '@phosphor-icons/react'

/**
 * Draw a shot's option icons, which act out what their option does while
 * their tile (a `group`) is pointed at, as Create's do in the Shot builder
 * (draw-a-shot.md, "Options' icons"). With "reduce motion" on, each stays
 * as it rests.
 */

/** The stroke Brush's paintbrush paints, in the icon's 24px box. */
const STROKE = 'M1.5 20c1.8-3 3.6-3 5 0s3.4 3 5 0 2.6-2.2 3.8-.6'

/** Brush: a paintbrush at the end of the stroke it painted. Pointed at, it
 *  paints the stroke again, left to right, its bristles on the paint's end
 *  (the timing of Describe your shot's pen), then lifts and goes back as
 *  the paint fades. */
export function PaintingBrushIcon() {
    return (
        <span className="relative block size-6">
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="absolute inset-0 size-6"
            >
                <path
                    d={STROKE}
                    pathLength={1}
                    strokeDasharray="1 1"
                    strokeDashoffset={0}
                    className="motion-safe:group-hover:animate-option-scribble-ink"
                />
            </svg>
            <PaintBrushIcon
                className="absolute top-0 left-0 size-6 motion-safe:group-hover:animate-option-pen-write"
                // Its bristles (lower left) on the stroke's path, upright,
                // at its end at rest.
                style={{
                    offsetPath: `path('${STROKE}')`,
                    offsetDistance: '100%',
                    offsetAnchor: '12% 88%',
                    offsetRotate: '0deg',
                }}
            />
        </span>
    )
}

const SHEET =
    'absolute size-4 motion-safe:transition-[translate,rotate] motion-safe:duration-300 motion-safe:ease-out'

/** Shapes: a square, a circle and a triangle in a pile, as on the brushes
 *  bar's Shapes. Pointed at, they fan out to the sides and up. */
export function FanningShapesIcon() {
    return (
        <span className="relative block size-6">
            <SquareIcon
                weight="bold"
                className={`${SHEET} bottom-0 left-0 -rotate-6 motion-safe:group-hover:-translate-x-1 motion-safe:group-hover:-rotate-12`}
            />
            <CircleIcon
                weight="bold"
                className={`${SHEET} right-0 bottom-0 rotate-6 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:rotate-12`}
            />
            <TriangleIcon
                weight="bold"
                className={`${SHEET} top-0 left-1 motion-safe:group-hover:-translate-y-1`}
            />
        </span>
    )
}

/** Text: a T. Pointed at, it steps aside for a typing caret, which
 *  blinks after it, as if about to type. */
export function TypingTextIcon() {
    return (
        <span className="relative block size-6">
            <TextTIcon className="size-6 motion-safe:transition-[translate] motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:-translate-x-1" />
            <span className="absolute top-1 -right-0.5 h-4 w-0.5 scale-y-0 rounded-full bg-current motion-safe:transition-[scale] motion-safe:duration-200 motion-safe:group-hover:scale-y-100 motion-safe:group-hover:animate-option-rec" />
        </span>
    )
}

/** The frame's thirds, in the icon's 24px box: two lines down, two across. */
const THIRDS = ['M9.5 3.5v17', 'M14.5 3.5v17', 'M3.5 9.5h17', 'M3.5 14.5h17']

/** Guides: a frame cut in thirds. Pointed at, its guides draw themselves
 *  in again, the two down then the two across. */
export function DrawingGuidesIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            className="size-6"
        >
            <rect x={3.5} y={3.5} width={17} height={17} rx={2} />
            {THIRDS.map((d, i) => (
                <path
                    key={d}
                    d={d}
                    pathLength={1}
                    strokeDasharray="1 1"
                    strokeDashoffset={0}
                    className="motion-safe:group-hover:animate-draw-guide-in"
                    style={{ animationDelay: `${i * 120}ms` }}
                />
            ))}
        </svg>
    )
}

/** Reference: a picture. Pointed at, it lifts and tips, and a pin drops
 *  in to pin it up, as on a reference board. */
export function PinnedPictureIcon() {
    return (
        <span className="relative block size-6">
            <ImageIcon className="size-6 origin-top motion-safe:transition-[translate,rotate] motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:translate-y-0.5 motion-safe:group-hover:rotate-6" />
            <PushPinIcon
                weight="fill"
                className="absolute -top-2 left-2 size-3 -translate-y-1 opacity-0 motion-safe:transition-[translate,opacity] motion-safe:delay-100 motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:translate-y-0 motion-safe:group-hover:opacity-100"
            />
        </span>
    )
}
