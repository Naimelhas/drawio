import {
    useEffect,
    useEffectEvent,
    useRef,
    useState,
    type DragEvent,
    type PointerEvent,
    type RefObject,
} from 'react'
import { useTranslation } from 'react-i18next'
import { TrashIcon } from '@phosphor-icons/react'

import { cn } from '@/shared/lib/utils'
import { PzazIconButton, PzazTextarea } from '@/shared/ui'

import { drawBrushStroke, steadyPoint } from '../../engine/brushes'
import type { BrushSettings } from '../../model/brushSettings'
import type { SketchGuides } from '../../model/sketchGuides'
import {
    SKETCH_HEIGHT,
    SKETCH_WIDTH,
    type BrushId,
    type FramePoint,
    type SketchLayer,
    type SketchStroke,
} from './brushes'
import type { BrushPoint } from '../../engine/brushes'
import { GuidesOverlay } from './GuidesOverlay'
import {
    drawShape,
    movedShape,
    PAPER_SHAPES,
    resizedShape,
    shapeAt,
    type PaperShape,
    type SketchShape,
} from './shapes'
import {
    boundsOf,
    movedStrokes,
    pickedColour,
    scaledStrokes,
    scaleOf,
    strokeAt,
    strokesInLasso,
    type FrameBox,
} from './selection'
import {
    drawText,
    isText,
    loadFonts,
    scaledText,
    textAt,
    textBox,
    textFont,
    wrapWidth,
    type SketchText,
} from './texts'
import { toFrame, viewTransform, zoomedAt, type SketchView } from './view'

/** A line's colour as the canvas takes it: the app's colours (`var(--…)`)
 *  read from the page, so they follow its theme; ink when it has none. */
export function canvasColour(
    style: CSSStyleDeclaration,
    colour: string | undefined,
): string {
    const ink = style.getPropertyValue('--ink').trim()
    if (!colour) return ink
    const name = /^var\((--[\w-]+)\)$/.exec(colour)?.[1]
    return name ? style.getPropertyValue(name).trim() || ink : colour
}

/** What a paper shape dragged from the panel carries: its kind. */
export const SHAPE_DRAG_TYPE = 'application/x-pzaz-paper-shape'

/** A layer's shapes, then its lines over them, each line with its brush's
 *  head, in its colour, then its texts on top. */
function paint(
    canvas: HTMLCanvasElement,
    layer: Pick<SketchLayer, 'strokes' | 'shapes' | 'texts'>,
    live: SketchStroke | null,
) {
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    const style = getComputedStyle(canvas)
    for (const item of layer.shapes ?? [])
        drawShape(ctx, item, (colour) => canvasColour(style, colour))
    const { strokes } = layer
    for (const stroke of live ? [...strokes, live] : strokes)
        drawBrushStroke(ctx, stroke, canvasColour(style, stroke.colour))
    for (const item of layer.texts ?? [])
        drawText(ctx, item, (colour) => canvasColour(style, colour))
}

/** A paper shape or a text: what the cursor picks, moves and sizes. */
export type FrameItem = SketchShape | SketchText

/** Where an item is on the frame. */
const boxOf = (item: FrameItem): FrameBox =>
    isText(item) ? textBox(item) : item

/** The brush's head: a thin dark ring with a light edge, seen on any
 *  drawing, never smaller than a few pixels. */
const RING =
    'pointer-events-none absolute aspect-square min-w-1 -translate-1/2 rounded-full border border-text outline outline-white'
/** How long a new size shows in the middle of the frame. */
const RING_PREVIEW_MS = 900

/** The frame's size on the page: as big as fits, widescreen. */
function useFittedSize(viewport: RefObject<HTMLDivElement | null>) {
    const [size, setSize] = useState({ width: 0, height: 0 })
    useEffect(() => {
        const element = viewport.current
        if (!element) return
        const fit = () => {
            const k = Math.min(
                element.clientWidth / SKETCH_WIDTH,
                element.clientHeight / SKETCH_HEIGHT,
            )
            setSize({ width: SKETCH_WIDTH * k, height: SKETCH_HEIGHT * k })
        }
        fit()
        if (typeof ResizeObserver === 'undefined') return
        const observer = new ResizeObserver(fit)
        observer.observe(element)
        return () => observer.disconnect()
    }, [viewport])
    return size
}

/**
 * A text's words typed right on the frame: a see-through box over the
 * text, in its own font and size (as the canvas draws it), so the caret
 * and selection sit on the letters while the canvas shows them. Its words
 * are the text's own, as in the panel's Words, so each shows the other's
 * typing as it happens. Typing is undone in one go; Escape, or a click
 * elsewhere, stops it.
 */
function FrameWords({
    text,
    frameWidth,
    onChange,
    onDone,
}: {
    text: SketchText
    /** The frame's width on the page, before zooming. */
    frameWidth: number
    onChange: (text: SketchText, options: { record: boolean }) => void
    onDone: () => void
}) {
    const { t } = useTranslation('draw')
    const ref = useRef<HTMLTextAreaElement>(null)
    // Typed in already: the next changes are undone with the first.
    const typed = useRef(false)
    const box = textBox(text)
    // A unit of the frame on the page; the zoom scales it with the frame.
    const unit = frameWidth > 0 ? frameWidth / SKETCH_WIDTH : 1
    // The drawing's own font, as on the canvas (`textFont`), with its line
    // height: the drawing's lettering, not one of the page's text styles.
    const font = `${text.weight} ${text.size * unit}px/1.2 "${text.font}", sans-serif`
    useEffect(() => {
        if (ref.current) ref.current.style.font = font
    }, [font])
    useEffect(() => {
        ref.current?.focus()
        ref.current?.select()
    }, [])
    return (
        <PzazTextarea
            ref={ref}
            aria-label={t('drawShot.text.typeOnFrame', 'Words on the frame')}
            data-testid="frame-words"
            value={text.text}
            spellCheck={false}
            onChange={(event) => {
                onChange(
                    { ...text, text: event.target.value },
                    { record: !typed.current },
                )
                typed.current = true
            }}
            onKeyDown={(event) => {
                if (event.key === 'Escape') onDone()
            }}
            onBlur={onDone}
            onPointerDown={(event) => event.stopPropagation()}
            style={{
                left: `${(box.x / SKETCH_WIDTH) * 100}%`,
                top: `${(box.y / SKETCH_HEIGHT) * 100}%`,
                // As wide as its lines may go, to the frame's right edge, so
                // it breaks them where the canvas does (`wrapWidth`).
                width: `${(wrapWidth(text) / SKETCH_WIDTH) * 100}%`,
                height: `${(box.height / SKETCH_HEIGHT) * 100}%`,
            }}
            className="absolute resize-none overflow-hidden rounded-none border-0 bg-transparent p-0 wrap-anywhere whitespace-pre-wrap text-transparent caret-purple selection:bg-lilac/60 focus-visible:ring-0"
        />
    )
}

/** What a press on the frame does: draw with the brush, box-select lines to
 *  move, scale or delete (the cursor), pick a colour, move the whole
 *  current layer, or nothing new (the cursor picks, it doesn't draw). */
export type SketchTool = 'brush' | 'picker' | 'layer' | 'pointer'

type Drag =
    | { kind: 'line'; live: SketchStroke; pointer: BrushPoint }
    | { kind: 'lasso'; points: FramePoint[] }
    | {
          kind: 'move' | 'scale'
          from: FramePoint
          origin: FramePoint
          original: SketchStroke[]
          moved: boolean
      }
    | {
          kind: 'shape-move' | 'shape-resize'
          from: FramePoint
          original: FrameItem
          moved: boolean
          /** A text clicked once more once picked: typed in, unless moved. */
          retype?: boolean
      }
    | { kind: 'pan'; from: [number, number]; pan: [number, number] }
    | { kind: 'vanishing'; index: 0 | 1; moved: boolean }

/**
 * The widescreen frame drawn on, seen as `view` says: each layer its own
 * canvas, the guides over them. A line follows the pen,
 * finger or mouse on the current layer while it's down, kept (`onStroke`)
 * once it's lifted, drawn with the brush's own head and settings; a pen's
 * pressure and tilt change it. A steadied line follows a little behind the
 * pointer, and ends where it was lifted. With `moving` (the hand, or space
 * held) or the middle button, a drag moves the view; the wheel moves it,
 * and zooms with Ctrl or ⌘ (a trackpad's pinch). With the cursor, a
 * drag from an empty place draws a box round lines of the current layer, then moves them
 * (dragged inside their box) or scales them (by its corner); with Pick a colour, a press
 * takes the colour drawn there; with Move the layer, a drag moves all its
 * lines; with the cursor, a click picks a line (Shift adds more), a drag
 * moves what's picked, and one from an empty place draws a selection box.
 */
export function SketchCanvas({
    layers,
    current,
    canDraw,
    brush,
    settings,
    onStroke,
    view,
    onView,
    moving,
    guides,
    vanishing,
    onVanishing,
    tool = 'brush',
    selected = [],
    onSelect,
    onChangeSelected,
    onDeleteSelected,
    onPickColour,
    pickedShape = null,
    onPickShape,
    onChangeShape,
    onDeleteShape,
    onDropShape,
    onPickText,
}: {
    /** Bottom to top. */
    layers: readonly SketchLayer[]
    current: number
    /** Off: the current layer is locked or hidden. */
    canDraw: boolean
    brush: BrushId
    settings: BrushSettings
    onStroke: (stroke: SketchStroke) => void
    view: SketchView
    onView: (view: SketchView) => void
    moving: boolean
    guides: SketchGuides
    vanishing: [FramePoint, FramePoint]
    /** `record: false`: part of the same drag, undone together with it. */
    onVanishing: (
        points: [FramePoint, FramePoint],
        options: { record: boolean },
    ) => void
    tool?: SketchTool
    /** The ids of the current layer's lines picked with the cursor. */
    selected?: readonly string[]
    onSelect?: (ids: string[]) => void
    /** The picked lines moved or scaled; `record: false`: part of the same
     *  drag, undone together with it. */
    onChangeSelected?: (
        strokes: SketchStroke[],
        options: { record: boolean },
    ) => void
    onDeleteSelected?: () => void
    /** The colour drawn where Pick a colour pressed; null for none. */
    onPickColour?: (colour: string | null) => void
    /** The id of the current layer's shape or text picked with the
     *  cursor. */
    pickedShape?: string | null
    onPickShape?: (id: string | null) => void
    /** The picked shape or text moved or sized; `record: false`: part of
     *  the same drag, undone together with it. */
    onChangeShape?: (item: FrameItem, options: { record: boolean }) => void
    onDeleteShape?: () => void
    /** A paper shape dropped on the frame, at that point. */
    onDropShape?: (shape: PaperShape, at: FramePoint) => void
    /** A text clicked with the cursor, on any shown, unlocked layer (each
     *  text has its own): that layer becomes the current one. */
    onPickText?: (layerId: string, id: string) => void
}) {
    const { t } = useTranslation('draw')
    const viewportRef = useRef<HTMLDivElement>(null)
    const frameRef = useRef<HTMLDivElement>(null)
    const canvases = useRef(new Map<string, HTMLCanvasElement>())
    const dragRef = useRef<Drag | null>(null)
    const size = useFittedSize(viewportRef)
    const layer = layers[current]
    const [lasso, setLasso] = useState<FramePoint[] | null>(null)
    const picked = layer
        ? layer.strokes.filter((stroke) => selected.includes(stroke.id))
        : []
    const box = boundsOf(picked)
    const shape: FrameItem | null =
        layer?.shapes?.find((item) => item.id === pickedShape) ??
        layer?.texts?.find((item) => item.id === pickedShape) ??
        null
    const shapeBox = shape && boxOf(shape)
    // The picked text being typed in on the frame (double-clicked, or
    // clicked again once picked).
    const [typing, setTyping] = useState<string | null>(null)
    const typed = shape && isText(shape) && shape.id === typing ? shape : null
    // The brush's head round the pointer, as big as it draws: moved by hand
    // on every pointer move, not re-rendered.
    const ringRef = useRef<HTMLDivElement>(null)
    const showsRing = tool === 'brush' && canDraw && !moving
    // A new size (the slider, or another brush) shows in the middle of the
    // frame for a moment, as the pointer is away on the slider.
    // The size last seen round the pointer (or shown long enough): another
    // one is previewed until then.
    const [seenSize, setSeenSize] = useState(settings.size)
    const previewing = settings.size !== seenSize
    useEffect(() => {
        if (!previewing) return
        const shown = settings.size
        const timer = setTimeout(() => setSeenSize(shown), RING_PREVIEW_MS)
        return () => clearTimeout(timer)
    }, [previewing, settings.size])

    // The texts' fonts, loaded once they're used: drawn again then (and
    // their boxes measured again).
    const fonts = [
        ...new Set(layers.flatMap((each) => (each.texts ?? []).map(textFont))),
    ].join('\n')
    const [loadedFonts, setLoadedFonts] = useState('')
    useEffect(() => {
        if (!fonts) return
        let live = true
        void loadFonts(fonts.split('\n')).then(() => {
            if (live) setLoadedFonts(fonts)
        })
        return () => {
            live = false
        }
    }, [fonts])

    // The canvases are drawn on outside React: again whenever lines change.
    useEffect(() => {
        for (const each of layers) {
            const canvas = canvases.current.get(each.id)
            if (canvas) paint(canvas, each, null)
        }
    }, [layers, loadedFonts])

    // The wheel moves the view, or zooms it with Ctrl or ⌘; it's listened to
    // by hand so the page doesn't scroll or zoom too.
    const onWheel = useEffectEvent((event: WheelEvent) => {
        event.preventDefault()
        const viewport = viewportRef.current
        if (!viewport) return
        if (event.ctrlKey || event.metaKey) {
            const rect = viewport.getBoundingClientRect()
            onView(
                zoomedAt(view, Math.exp(-event.deltaY / 200), [
                    event.clientX - rect.left - rect.width / 2,
                    event.clientY - rect.top - rect.height / 2,
                ]),
            )
        } else
            onView({
                ...view,
                pan: [view.pan[0] - event.deltaX, view.pan[1] - event.deltaY],
            })
    })
    useEffect(() => {
        const viewport = viewportRef.current
        if (!viewport) return
        const listener = (event: WheelEvent) => onWheel(event)
        viewport.addEventListener('wheel', listener, { passive: false })
        return () => viewport.removeEventListener('wheel', listener)
    }, [])

    const frameAt = (event: {
        clientX: number
        clientY: number
    }): FramePoint => {
        const frame = frameRef.current
        const rect = frame?.getBoundingClientRect()
        return toFrame(
            [event.clientX, event.clientY],
            rect
                ? [rect.left + rect.width / 2, rect.top + rect.height / 2]
                : [0, 0],
            view,
            frame?.offsetWidth ?? 0,
        )
    }

    const pointAt = (event: PointerEvent): BrushPoint => {
        const [x, y] = frameAt(event)
        if (event.pointerType !== 'pen') return [x, y]
        // Tilt only where the pen sends it.
        return event.tiltX || event.tiltY
            ? [x, y, event.pressure, event.tiltX, event.tiltY]
            : [x, y, event.pressure]
    }

    const liveCanvas = () => (layer ? canvases.current.get(layer.id) : null)

    // The colour at a point: the top shown layer's drawn there.
    const colourAt = ([x, y]: FramePoint) => {
        const samples: number[][] = []
        for (const each of layers.toReversed()) {
            if (!each.visible) continue
            const ctx = canvases.current
                .get(each.id)
                ?.getContext('2d', { willReadFrequently: true })
            if (!ctx) continue
            samples.push([
                ...ctx.getImageData(Math.round(x), Math.round(y), 1, 1).data,
            ])
        }
        return pickedColour(samples)
    }

    const startSelecting = (event: PointerEvent<HTMLDivElement>) => {
        const at = frameAt(event)
        // A text, on top of everything: picked on its own layer, and a drag
        // from there moves it.
        for (const each of layers.toReversed()) {
            if (!each.visible || each.locked) continue
            const text = textAt(each.texts ?? [], at)
            if (!text) continue
            onSelect?.([])
            onPickText?.(each.id, text.id)
            dragRef.current = {
                kind: 'shape-move',
                from: at,
                original: text,
                moved: false,
                retype: text.id === pickedShape,
            }
            return
        }
        const inBox =
            box &&
            at[0] >= box.x &&
            at[0] <= box.x + box.width &&
            at[1] >= box.y &&
            at[1] <= box.y + box.height
        if (inBox) {
            dragRef.current = {
                kind: 'move',
                from: at,
                origin: at,
                original: picked,
                moved: false,
            }
            return
        }
        // The cursor: a click on a line picks it (with Shift, adds it or
        // takes it out), and a drag from there moves what's picked.
        const hit =
            tool === 'pointer' && layer ? strokeAt(layer.strokes, at) : null
        if (hit && layer) {
            onPickShape?.(null)
            const ids = event.shiftKey
                ? selected.includes(hit)
                    ? selected.filter((id) => id !== hit)
                    : [...selected, hit]
                : [hit]
            onSelect?.(ids)
            dragRef.current = {
                kind: 'move',
                from: at,
                origin: at,
                original: layer.strokes.filter((stroke) =>
                    ids.includes(stroke.id),
                ),
                moved: false,
            }
            return
        }
        // A shape: picked, and a drag from there moves it.
        const hitShape =
            tool === 'pointer' && layer?.shapes
                ? shapeAt(layer.shapes, at)
                : null
        const found = layer?.shapes?.find((item) => item.id === hitShape)
        if (found) {
            onSelect?.([])
            onPickShape?.(found.id)
            dragRef.current = {
                kind: 'shape-move',
                from: at,
                original: found,
                moved: false,
            }
            return
        }
        onPickShape?.(null)
        onSelect?.([])
        dragRef.current = { kind: 'lasso', points: [at] }
        setLasso(null)
    }

    const startScaling = (event: PointerEvent, from: FrameBox) => {
        event.stopPropagation()
        frameRef.current?.setPointerCapture?.(event.pointerId)
        dragRef.current = {
            kind: 'scale',
            from: frameAt(event),
            origin: [from.x, from.y],
            original: picked,
            moved: false,
        }
    }

    const startResizing = (event: PointerEvent, from: FrameItem) => {
        event.stopPropagation()
        frameRef.current?.setPointerCapture?.(event.pointerId)
        dragRef.current = {
            kind: 'shape-resize',
            from: frameAt(event),
            original: from,
            moved: false,
        }
    }

    // A paper shape dragged from the panel and let go over the frame.
    const carriesShape = (event: DragEvent) =>
        event.dataTransfer.types.includes(SHAPE_DRAG_TYPE)
    const onDrop = (event: DragEvent<HTMLDivElement>) => {
        if (!carriesShape(event)) return
        event.preventDefault()
        const kind = event.dataTransfer.getData(SHAPE_DRAG_TYPE)
        if ((PAPER_SHAPES as readonly string[]).includes(kind))
            onDropShape?.(kind as PaperShape, frameAt(event))
    }

    const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
        // The middle button moves the view; the others don't draw.
        const panning = moving || event.button === 1
        if (!panning && event.button > 0) return
        if (!panning && tool === 'picker') {
            onPickColour?.(colourAt(frameAt(event)))
            return
        }
        if (!panning && (!canDraw || !layer)) return
        event.currentTarget.setPointerCapture?.(event.pointerId)
        if (panning) {
            dragRef.current = {
                kind: 'pan',
                from: [event.clientX, event.clientY],
                pan: view.pan,
            }
            return
        }
        if (tool === 'pointer') {
            startSelecting(event)
            return
        }
        if (tool === 'layer') {
            const at = frameAt(event)
            dragRef.current = {
                kind: 'move',
                from: at,
                origin: at,
                original: layer.strokes,
                moved: false,
            }
            return
        }
        const point = pointAt(event)
        const live: SketchStroke = {
            id: crypto.randomUUID(),
            brush,
            size: settings.size,
            // The eraser rubs out, whatever the colour.
            ...(brush === 'bevel-eraser' ? {} : { colour: settings.colour }),
            opacity: settings.opacity / 100,
            pressure: settings.pressure,
            points: [point],
        }
        dragRef.current = { kind: 'line', live, pointer: point }
        const canvas = liveCanvas()
        if (canvas) paint(canvas, layer, live)
    }

    const moveRing = (event: PointerEvent) => {
        const ring = ringRef.current
        if (!ring) return
        // A finger hides what's under it anyway.
        if (event.pointerType === 'touch') {
            ring.hidden = true
            return
        }
        const [x, y] = frameAt(event)
        ring.style.left = `${(x / SKETCH_WIDTH) * 100}%`
        ring.style.top = `${(y / SKETCH_HEIGHT) * 100}%`
        ring.hidden = false
        setSeenSize(settings.size)
    }

    const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
        moveRing(event)
        const drag = dragRef.current
        if (!drag) return
        if (drag.kind === 'pan') {
            onView({
                ...view,
                pan: [
                    drag.pan[0] + event.clientX - drag.from[0],
                    drag.pan[1] + event.clientY - drag.from[1],
                ],
            })
            return
        }
        if (drag.kind === 'vanishing') {
            const next: [FramePoint, FramePoint] = [...vanishing]
            next[drag.index] = frameAt(event)
            onVanishing(next, { record: !drag.moved })
            drag.moved = true
            return
        }
        if (drag.kind === 'lasso') {
            // A box from where it began to the pointer, as a corner list.
            const [x, y] = drag.points[0]
            const [ex, ey] = frameAt(event)
            drag.points = [
                [x, y],
                [ex, y],
                [ex, ey],
                [x, ey],
            ]
            setLasso(drag.points)
            return
        }
        if (drag.kind === 'shape-move' || drag.kind === 'shape-resize') {
            const at = frameAt(event)
            const { original } = drag
            const [dx, dy] = [at[0] - drag.from[0], at[1] - drag.from[1]]
            const was = boxOf(original)
            const corner: FramePoint = [
                was.x + was.width + dx,
                was.y + was.height + dy,
            ]
            onChangeShape?.(
                drag.kind === 'shape-move'
                    ? movedShape(original, dx, dy)
                    : isText(original)
                      ? scaledText(original, corner)
                      : resizedShape(original, corner),
                { record: !drag.moved },
            )
            drag.moved = true
            return
        }
        if (drag.kind === 'move' || drag.kind === 'scale') {
            const at = frameAt(event)
            onChangeSelected?.(
                drag.kind === 'move'
                    ? movedStrokes(
                          drag.original,
                          at[0] - drag.from[0],
                          at[1] - drag.from[1],
                      )
                    : scaledStrokes(
                          drag.original,
                          drag.origin,
                          scaleOf(drag.origin, drag.from, at),
                      ),
                { record: !drag.moved },
            )
            drag.moved = true
            return
        }
        if (drag.kind !== 'line') return
        const point = pointAt(event)
        drag.pointer = point
        const last = drag.live.points.at(-1)
        drag.live.points.push(
            last && settings.steady
                ? steadyPoint(last, point, settings.steady)
                : point,
        )
        const canvas = liveCanvas()
        if (canvas && layer) paint(canvas, layer, drag.live)
    }

    const onPointerUp = () => {
        const drag = dragRef.current
        dragRef.current = null
        if (drag?.kind === 'shape-move' && drag.retype && !drag.moved)
            setTyping(drag.original.id)
        if (drag?.kind === 'lasso') {
            setLasso(null)
            if (layer) onSelect?.(strokesInLasso(layer.strokes, drag.points))
        }
        if (drag?.kind !== 'line') return
        const { live, pointer } = drag
        // A steadied line catches up with the pointer.
        if (live.points.at(-1) !== pointer) live.points.push(pointer)
        onStroke(live)
    }

    return (
        <div
            ref={viewportRef}
            className="relative flex size-full items-center justify-center overflow-hidden"
            // Never scrolled either (as the frame below).
            onScroll={(event) => {
                event.currentTarget.scrollTop = 0
                event.currentTarget.scrollLeft = 0
            }}
        >
            <div
                ref={frameRef}
                aria-label={t(
                    'drawShot.canvas',
                    'The frame, to draw on',
                )}
                role="img"
                data-moving={moving || undefined}
                style={{
                    width: size.width || undefined,
                    height: size.height || undefined,
                    transform: viewTransform(view),
                    // A dotted whiteboard: a dot every 40 units of the frame
                    // (never part of the shot's picture).
                    backgroundImage:
                        'radial-gradient(circle, var(--lilac) 1.5px, transparent 1.5px)',
                    backgroundSize: size.width
                        ? `${(size.width * 40) / SKETCH_WIDTH}px ${(size.width * 40) / SKETCH_WIDTH}px`
                        : undefined,
                }}
                className={cn(
                    'relative shrink-0 touch-none overflow-hidden rounded-md border border-line bg-white',
                    moving
                        ? 'cursor-grab active:cursor-grabbing'
                        : tool === 'picker'
                          ? 'cursor-crosshair'
                          : tool === 'pointer' && canDraw
                            ? 'cursor-default'
                            : tool === 'layer' && canDraw
                              ? 'cursor-move'
                              : canDraw
                                ? 'cursor-crosshair'
                                : 'cursor-not-allowed',
                )}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onPointerLeave={() => {
                    if (ringRef.current) ringRef.current.hidden = true
                }}
                onDragOver={(event) => {
                    if (!carriesShape(event) || !canDraw) return
                    event.preventDefault()
                    event.dataTransfer.dropEffect = 'copy'
                }}
                onDrop={onDrop}
                // Never scrolled: the browser scrolls it to show a caret
                // past its edge, which would move the drawing out of place.
                onScroll={(event) => {
                    event.currentTarget.scrollTop = 0
                    event.currentTarget.scrollLeft = 0
                }}
                onDoubleClick={(event) => {
                    // A text double-clicked with the cursor: typed in.
                    if (tool !== 'pointer' || moving || !canDraw) return
                    const at = frameAt(event)
                    for (const each of layers.toReversed()) {
                        if (!each.visible || each.locked) continue
                        const text = textAt(each.texts ?? [], at)
                        if (!text) continue
                        onPickText?.(each.id, text.id)
                        setTyping(text.id)
                        return
                    }
                }}
            >
                {layers.map((each) => (
                    <canvas
                        key={each.id}
                        ref={(canvas) => {
                            if (canvas) canvases.current.set(each.id, canvas)
                            else canvases.current.delete(each.id)
                        }}
                        data-layer={each.name}
                        width={SKETCH_WIDTH}
                        height={SKETCH_HEIGHT}
                        hidden={!each.visible}
                        style={{ opacity: each.opacity }}
                        className="pointer-events-none absolute inset-0 size-full"
                    />
                ))}
                <GuidesOverlay
                    guides={guides}
                    vanishing={vanishing}
                    onGrabVanishing={(index, event) => {
                        event.stopPropagation()
                        frameRef.current?.setPointerCapture?.(event.pointerId)
                        dragRef.current = {
                            kind: 'vanishing',
                            index,
                            moved: false,
                        }
                    }}
                    onNudgeVanishing={(points) =>
                        onVanishing(points, { record: true })
                    }
                />
                {shape && shapeBox && (
                    <>
                        <svg
                            viewBox={`0 0 ${SKETCH_WIDTH} ${SKETCH_HEIGHT}`}
                            className="pointer-events-none absolute inset-0 size-full fill-none stroke-purple"
                            aria-hidden
                        >
                            <rect
                                data-testid="shape-selection"
                                x={shapeBox.x}
                                y={shapeBox.y}
                                width={shapeBox.width}
                                height={shapeBox.height}
                                strokeDasharray="6 4"
                                strokeWidth={1.5}
                                vectorEffect="non-scaling-stroke"
                            />
                        </svg>
                        <div
                            role="presentation"
                            data-testid="shape-resize-handle"
                            style={{
                                left: `${((shapeBox.x + shapeBox.width) / SKETCH_WIDTH) * 100}%`,
                                top: `${((shapeBox.y + shapeBox.height) / SKETCH_HEIGHT) * 100}%`,
                            }}
                            className="absolute size-3 -translate-1/2 cursor-nwse-resize rounded-full border-2 border-purple bg-white"
                            onPointerDown={(event) =>
                                startResizing(event, shape)
                            }
                        />
                        {typed && (
                            <FrameWords
                                key={typed.id}
                                text={typed}
                                frameWidth={size.width}
                                onChange={(text, options) =>
                                    onChangeShape?.(text, options)
                                }
                                onDone={() => setTyping(null)}
                            />
                        )}
                        <div
                            style={{
                                left: `${((shapeBox.x + shapeBox.width) / SKETCH_WIDTH) * 100}%`,
                                top: `${(shapeBox.y / SKETCH_HEIGHT) * 100}%`,
                            }}
                            className="absolute -translate-x-full -translate-y-full pb-1"
                            onPointerDown={(event) => event.stopPropagation()}
                        >
                            <PzazIconButton
                                className="border border-line bg-white"
                                size="small"
                                tone="danger"
                                label={
                                    isText(shape)
                                        ? t(
                                              'drawShot.text.delete',
                                              'Delete the text',
                                          )
                                        : t(
                                              'drawShot.shapes.delete',
                                              'Delete the shape',
                                          )
                                }
                                onClick={onDeleteShape}
                            >
                                <TrashIcon aria-hidden />
                            </PzazIconButton>
                        </div>
                    </>
                )}
                {(lasso || box) && (
                    <svg
                        viewBox={`0 0 ${SKETCH_WIDTH} ${SKETCH_HEIGHT}`}
                        className="pointer-events-none absolute inset-0 size-full fill-none stroke-purple"
                        aria-hidden
                    >
                        {lasso && (
                            <polygon
                                data-testid="lasso"
                                points={lasso.join(' ')}
                                strokeDasharray="6 4"
                                strokeWidth={1.5}
                                className="fill-lilac/40"
                                vectorEffect="non-scaling-stroke"
                            />
                        )}
                        {box && (
                            <rect
                                data-testid="selection"
                                x={box.x}
                                y={box.y}
                                width={box.width}
                                height={box.height}
                                strokeDasharray="6 4"
                                strokeWidth={1.5}
                                vectorEffect="non-scaling-stroke"
                            />
                        )}
                    </svg>
                )}
                {showsRing && (
                    <div
                        ref={ringRef}
                        data-testid="brush-ring"
                        hidden
                        aria-hidden
                        style={{
                            width: `${(settings.size / SKETCH_WIDTH) * 100}%`,
                        }}
                        className={RING}
                    />
                )}
                {showsRing && previewing && (
                    <div
                        data-testid="brush-ring-preview"
                        aria-hidden
                        style={{
                            left: '50%',
                            top: '50%',
                            width: `${(settings.size / SKETCH_WIDTH) * 100}%`,
                        }}
                        className={`${RING} motion-safe:animate-in motion-safe:fade-in-0`}
                    />
                )}
                {box && !lasso && (
                    <>
                        <div
                            role="presentation"
                            data-testid="scale-handle"
                            style={{
                                left: `${((box.x + box.width) / SKETCH_WIDTH) * 100}%`,
                                top: `${((box.y + box.height) / SKETCH_HEIGHT) * 100}%`,
                            }}
                            className="absolute size-3 -translate-1/2 cursor-nwse-resize rounded-full border-2 border-purple bg-white"
                            onPointerDown={(event) => startScaling(event, box)}
                        />
                        <div
                            style={{
                                left: `${((box.x + box.width) / SKETCH_WIDTH) * 100}%`,
                                top: `${(box.y / SKETCH_HEIGHT) * 100}%`,
                            }}
                            className="absolute -translate-x-full -translate-y-full pb-1"
                            onPointerDown={(event) => event.stopPropagation()}
                        >
                            <PzazIconButton
                                className="border border-line bg-white"
                                size="small"
                                tone="danger"
                                label={t(
                                    'drawShot.select.delete',
                                    'Delete the selection',
                                )}
                                onClick={onDeleteSelected}
                            >
                                <TrashIcon aria-hidden />
                            </PzazIconButton>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}
