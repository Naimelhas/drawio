import { SKETCH_HEIGHT, SKETCH_WIDTH, type FramePoint } from './brushes'

/** How the frame is seen: zoomed, moved and turned on screen, and flipped
 *  with Mirror the drawing. Only the view: the drawing doesn't change. */
export type SketchView = {
    zoom: number
    /** Moved by, in screen pixels. */
    pan: [number, number]
    /** Turned by, in degrees, clockwise. */
    turn: number
    mirror: boolean
}

export const START_VIEW: SketchView = {
    zoom: 1,
    pan: [0, 0],
    turn: 0,
    mirror: false,
}

export const MIN_ZOOM = 0.25
export const MAX_ZOOM = 8
/** Each zoom in or out. */
export const ZOOM_STEP = 1.25
/** Each turn of the page (R, or Shift R back). */
export const TURN_STEP = 15

export const clampZoom = (zoom: number) =>
    Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom))

/** The turn kept between -180 and 180. */
export const turned = (turn: number, by: number) =>
    ((((turn + by + 180) % 360) + 360) % 360) - 180

/** The frame's CSS transform for a view, about its middle. */
export const viewTransform = ({ zoom, pan, turn, mirror }: SketchView) =>
    `translate(${pan[0]}px, ${pan[1]}px) rotate(${turn}deg) scale(${zoom})${
        mirror ? ' scaleX(-1)' : ''
    }`

/**
 * Where on the frame a pointer is, in the frame's units: from its offset
 * from the frame's middle on screen (`centre`, which moving it shifts but
 * turning about it doesn't), turned, zoomed and flipped back. `width` is the
 * frame's width on the page before zooming.
 */
export function toFrame(
    client: [number, number],
    centre: [number, number],
    view: SketchView,
    width: number,
): FramePoint {
    let dx = client[0] - centre[0]
    let dy = client[1] - centre[1]
    const r = (-view.turn * Math.PI) / 180
    ;[dx, dy] = [
        dx * Math.cos(r) - dy * Math.sin(r),
        dx * Math.sin(r) + dy * Math.cos(r),
    ]
    dx /= view.zoom
    dy /= view.zoom
    if (view.mirror) dx = -dx
    // Not laid out yet (or in tests): a pixel is a unit.
    const scale = width > 0 ? SKETCH_WIDTH / width : 1
    return [SKETCH_WIDTH / 2 + dx * scale, SKETCH_HEIGHT / 2 + dy * scale]
}

/** Zoomed by `factor` about a point on screen (`at`, from the frame's
 *  middle before moving), so what's under it stays there. */
export function zoomedAt(
    view: SketchView,
    factor: number,
    at: [number, number] = [view.pan[0], view.pan[1]],
): SketchView {
    const zoom = clampZoom(view.zoom * factor)
    const k = zoom / view.zoom
    return {
        ...view,
        zoom,
        pan: [
            at[0] - (at[0] - view.pan[0]) * k,
            at[1] - (at[1] - view.pan[1]) * k,
        ],
    }
}
