import type {
    Assign,
    AssignKind,
    ElementStroke,
    FigureStroke,
    Sequence,
    Stroke,
} from './types'

/** What can be given to someone: a figure (a character) or an element (an
 *  object). */
export type Assignable = FigureStroke | ElementStroke

export const isAssignable = (s: Stroke): s is Assignable =>
    s.t === 'figure' || s.t === 'element'

/** A pack drawing of a person or an animal, which can be a character. */
export const isCharacterElement = (ref: string): boolean =>
    ref.startsWith('pack:people-and-poses/') || ref.startsWith('pack:animals/')

/** Who a stroke of type `t` (an element drawing `ref`) can be given to:
 *  figures and drawn people and animals are characters, other elements are
 *  objects. */
const kindFor = (t: string, ref: unknown): AssignKind | null =>
    t === 'figure'
        ? 'character'
        : t !== 'element'
          ? null
          : typeof ref === 'string' && isCharacterElement(ref)
            ? 'character'
            : 'object'

/** Who a stroke can be given to: figures and drawn people and animals are
 *  characters, other elements are objects. */
export const assignKindOf = (s: Stroke): AssignKind | null =>
    kindFor(s.t, s.t === 'element' ? s.ref : undefined)

/** A character or object of the project, as the page lists it. */
export interface AssignOption {
    id: number
    name: string
    /** Its Design picture, for the avatar beside the name. */
    image?: string
}

/** The project's characters and objects, for the Assign choice. */
export interface Assignables {
    characters: AssignOption[]
    objects: AssignOption[]
}

/** The ink of each one given: paint in the picture, as the paper's white
 *  is, so the render can tell who is who; never the theme's. Strong and far
 *  apart, so none is taken for another. */
export const ASSIGN_COLOURS = [
    'crimson',
    'royalblue',
    'darkorange',
    'forestgreen',
    'darkviolet',
    'deeppink',
    'teal',
    'saddlebrown',
    'goldenrod',
    'steelblue',
    'olivedrab',
    'slateblue',
] as const

export const sameAssign = (a?: Assign, b?: Assign): boolean =>
    !!a && !!b && a.kind === b.kind && a.id === b.id

/** A stored `assign`, if it's one for this kind of stroke (of type `t`, an
 *  element drawing `ref`). */
export function normalizeAssign(
    v: unknown,
    t: string,
    ref?: unknown,
): Assign | undefined {
    if (typeof v !== 'object' || v === null) return undefined
    const { kind, id } = v as Record<string, unknown>
    const wanted = kindFor(t, ref)
    if (!wanted || kind !== wanted) return undefined
    if (typeof id !== 'number' || !Number.isInteger(id) || id <= 0)
        return undefined
    return { kind: wanted, id }
}

const assignedStrokes = (p: Sequence): Assignable[] =>
    p.shots.flatMap((shot) =>
        shot.panels.flatMap((panel) =>
            panel.layers.flatMap((layer) =>
                layer.strokes.filter(
                    (s): s is Assignable => isAssignable(s) && !!s.assign,
                ),
            ),
        ),
    )

/** The colour of one given in this drawing: the one it already has here,
 *  or the first no one else has. */
export function assignColour(p: Sequence, assign: Assign): string {
    const given = assignedStrokes(p)
    const own = given.find((s) => sameAssign(s.assign, assign))
    if (own) return own.color
    const taken = new Set(given.map((s) => s.color))
    return (
        ASSIGN_COLOURS.find((colour) => !taken.has(colour)) ??
        ASSIGN_COLOURS[given.length % ASSIGN_COLOURS.length]
    )
}

/** Given to `assign` in its colour, or (null) taken off, back in `ink`. */
export function setAssign(
    s: Assignable,
    assign: Assign | null,
    colour: string,
): Assignable {
    if (!assign) {
        const { assign: _off, ...rest } = s
        return { ...rest, color: colour } as Assignable
    }
    return { ...s, assign, color: colour }
}

/** Its character's or object's name; undefined when it isn't given, or the
 *  one it was given to is gone (it then shows as not assigned). */
export function assignedName(
    s: Stroke,
    assignables: Assignables | undefined,
): string | undefined {
    if (!isAssignable(s) || !s.assign || !assignables) return undefined
    const list =
        s.assign.kind === 'character'
            ? assignables.characters
            : assignables.objects
    return list.find((each) => each.id === s.assign!.id)?.name
}
