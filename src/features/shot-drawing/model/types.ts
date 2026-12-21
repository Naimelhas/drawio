/** The frame's shape as "W:H" ("16:9", "2.39:1", a custom "5:71"). */
export type Aspect = string

export type DrawToolId =
    | 'pencil'
    | 'brush'
    | 'eraser'
    | 'line'
    | 'rect'
    | 'ellipse'
    | 'arrow'
    | 'text'
    | 'figure'

export type ToolId =
    | DrawToolId
    | 'select'
    | 'eyedrop'
    | 'hand'
    | 'rotate'
    | 'zoom'

/** [x, y] or [x, y, pressure]. Frame units: origin at the centre of the
 *  frame, 1920 on the long side. */
export type Point = [number, number] | [number, number, number]

interface StrokeBase {
    id: string
    color: string
    size: number
    opacity: number
    pts: Point[]
    /** Hidden by its eye in Layers: not painted, sent to the render or
     *  picked on the picture. Unset, it shows. */
    hidden?: true
    /** Grouped in Layers under another thing drawn on the same layer (its
     *  id): listed right under it, hidden and shown with it. */
    group?: string
}
export interface FreehandStroke extends StrokeBase {
    t: 'pencil' | 'brush' | 'eraser'
    /** The points carry pen pressure. */
    pr?: boolean
}
export interface LineStroke extends StrokeBase {
    t: 'line'
}
export interface ShapeStroke extends StrokeBase {
    t: 'rect' | 'ellipse'
    fill?: boolean
    fillColor?: string
}
/** `block`: a camera move. `line`: an action. */
export type ArrowStyle = 'block' | 'line'
export interface ArrowStroke extends StrokeBase {
    t: 'arrow'
    style: ArrowStyle
    fill?: boolean
    fillColor?: string
}
/** How a text's lines line up with one another. */
export type TextAlign = 'left' | 'center' | 'right'
/** Text design's look for a text (`TEXT_FONTS`). Unset, a text looks as Draw's
 *  always did: the app's font, bold, lined up left, no outline. */
export interface TextStyle {
    font?: string
    bold?: boolean
    italic?: boolean
    align?: TextAlign
    /** A thin line around the letters, in black or white, whichever stands
     *  out from the text's colour. */
    outline?: boolean
}
export interface TextStroke extends StrokeBase, TextStyle {
    t: 'text'
    text: string
}
/** `pts` are two opposite corners. */
export interface ImageStroke extends StrokeBase {
    t: 'image'
    src: string
}
/** Who a figure (a Design character) or an element (a Design object) is,
 *  by its id in the project. */
export type AssignKind = 'character' | 'object'
export interface Assign {
    kind: AssignKind
    id: number
}
/** A drawing from the built-in library (`model/elements.ts`), in the
 *  stroke's colour. `pts` are two opposite corners as if it weren't turned
 *  (their order mirrors it, as a picture's do). */
export interface ElementStroke extends StrokeBase {
    t: 'element'
    /** Its id in the library. */
    ref: string
    /** Degrees, clockwise, about its middle. */
    rot: number
    /** The Design object it is, drawn in its colour. */
    assign?: Assign
}
/** [x, y, z] in the figure's own body: x to its left, y down, z towards
 *  the camera when it faces front; 1 is about its height. */
export type Joint = [number, number, number]
/** Which way a figure looks: three-quarter ones turned to the frame's right
 *  (Flip turns them to the left). */
export type Facing = 'front' | 'front34' | 'right' | 'back34' | 'back' | 'left'
export type PoseId =
    | 'standing'
    | 'walking'
    | 'running'
    | 'sitting'
    | 'kneeling'
    | 'pointing'
    | 'armsCrossed'
    | 'lyingDown'
export type AnimalPoseId =
    | 'standing'
    | 'walking'
    | 'running'
    | 'sitting'
    | 'lying'
    | 'jumping'
/** The ready poses of the other animal shapes (`model/shapeRigs.ts`). */
export type ShapePoseId =
    | 'standing'
    | 'flying'
    | 'wingsFolded'
    | 'swimming'
    | 'turning'
    | 'slithering'
    | 'coiled'
    | 'raised'
    | 'walking'
    | 'floating'
    | 'reaching'
export type FigurePoseId = PoseId | AnimalPoseId | ShapePoseId
/** The other animal shapes: Winged biped, Fin swimmer, Limbless, Many legs
 *  and Soft arms (`model/shapeRigs.ts`). */
export type ShapeRig =
    | 'winged'
    | 'swimmer'
    | 'legless'
    | 'manyLegs'
    | 'tentacles'
/** A stickman, a four-legged animal (`model/animalRig.ts`), or another
 *  animal shape. */
export type FigureRig = 'person' | 'animal' | ShapeRig
/** What the Figure tool puts down: a figure, or an object's shape (an
 *  element, `OBJECT_REF`, which takes a Design object). */
export type FigureKind = FigureRig | 'object'
/** What an animal's stretch lengthens: the four-legged one's body, legs,
 *  neck and tail; a Winged biped's wings, a Fin swimmer's fins, Limbless'
 *  spine, Soft arms' arms. */
export type StretchPart =
    | 'body'
    | 'legs'
    | 'neck'
    | 'tail'
    | 'wings'
    | 'fins'
    | 'spine'
    | 'arms'
/** An animal's stretch, each part's length times its usual (a part left
 *  out is 1): a dog is all 1, a horse has long legs and neck. Each shape
 *  has only its own parts. */
export type Proportions = Partial<Record<StretchPart, number>>
/** A posable stickman or animal (`model/figureRig.ts`). `joints` are its
 *  pose, as if it faced front; `pts` are where they show in the frame,
 *  worked out from it, its place (`pts[0]`, the hips' middle), `facing`,
 *  `flip`, `scale` and `rot`. */
export interface FigureStroke extends StrokeBase {
    t: 'figure'
    rig: FigureRig
    joints: Joint[]
    facing: Facing
    flip: boolean
    /** Frame units for 1 of `joints`. */
    scale: number
    /** Degrees, clockwise. */
    rot: number
    /** The ready pose last chosen. */
    pose?: FigurePoseId
    /** An animal's stretch. */
    proportions?: Proportions
    /** What an animal is, typed in its "Which animal" box ("golden
     *  eagle"): what the render draws when no character is given. */
    species?: string
    /** The Design character it is, drawn in its colour. */
    assign?: Assign
}
export type Stroke =
    | FreehandStroke
    | LineStroke
    | ShapeStroke
    | ArrowStroke
    | TextStroke
    | ImageStroke
    | ElementStroke
    | FigureStroke

export interface Layer {
    id: string
    name: string
    visible: boolean
    locked: boolean
    opacity: number
    strokes: Stroke[]
}

export interface Panel {
    id: string
    /** Bottom to top. */
    layers: Layer[]
}

export interface Shot {
    id: string
    number: string
    panels: Panel[]
    /** Compose put a figure for each of the shot's characters on it once
     *  (`composeFiguresFromShot`), so it never does again. */
    figuresFromShot?: boolean
    /** Compose put an outline for each of the shot's objects on it once, so
     *  it never does again. */
    objectsFromShot?: boolean
    /** The shot's picture (its main variant) they were placed from, so Place
     *  from shot again shows once it shows another. */
    placedFromPicture?: number
}

/** What the Board says about a shot being drawn. */
export interface ShotInfo {
    number: string
    /** Blank when it has none. */
    title: string
    aspect: Aspect
}

/** The shots being drawn, in order. */
export interface Sequence {
    app: 'pzaz-shot-designer'
    version: 1
    aspect: Aspect
    shots: Shot[]
}

export interface ViewState {
    x: number
    y: number
    zoom: number
    rot: number
}
export interface Guides {
    thirds: boolean
    safe: boolean
    centre: boolean
}
export interface ToolSetting {
    size: number
    opacity: number
}
export type ToolSettings = Record<DrawToolId, ToolSetting>

/** The shot, panel and layer being drawn on, by position. */
export interface Nav {
    si: number
    pi: number
    li: number
}

/** The drawing tools' choices. */
export interface ToolState {
    tool: ToolId
    settings: ToolSettings
    color: string
    fillColor: string
    shapeFill: boolean
    arrowStyle: ArrowStyle
    /** What the Figure tool puts down; a person when unset. */
    figureRig?: FigureKind
    /** 0 (off) to 0.9. */
    smoothing: number
    /** The pen's pressure changes a line's width. */
    pressure: boolean
    guides: Guides
    /** As if Shift were held: squares, circles, steps of 15°. */
    constrain: boolean
    /** The zoom tool zooms out, as if Alt were held. */
    zoomOut: boolean
    /** The eyedropper was chosen to pick a colour for this tool, and goes
     *  back to it after one pick. */
    pickFor?: ToolId
    /** What a new text looks like (Text design's options); unset, Draw's
     *  look. */
    textStyle?: TextStyle
}
