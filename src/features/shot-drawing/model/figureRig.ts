import {
    ANIMAL_HEAD,
    ANIMAL_HEAD_RADIUS,
    ANIMAL_MUZZLE,
    ANIMAL_PARENT,
    ANIMAL_POSES,
    animalPoseJoints,
    DEFAULT_PROPORTIONS,
    normalizeProportions,
    PROPORTION_PARTS,
    stretchJoints,
} from './animalRig'
import {
    normalizeShapeProportions,
    SHAPES,
    shapePoseJoints,
    shapePoses,
    stretchShapeJoints,
} from './shapeRigs'
import type {
    Facing,
    FigurePoseId,
    FigureRig,
    FigureStroke,
    Joint,
    Point,
    PoseId,
    Proportions,
    ShapeRig,
    StretchPart,
} from './types'
import { add, cross, dot, length, mul, sub, unit, type Vec } from './vec'

/* A posable stickman, a four-legged animal or another animal shape (`rig`,
 * its bones in `animalRig.ts` or `shapeRigs.ts`): what follows works on
 * all. Its pose is kept as points in its own body (`joints`,
 * as if it faced front), so turning it to face another way, or bending a
 * limb towards or away from the camera, keeps every bone's length. Where
 * the joints show in the frame (`pts`) is worked out from the pose, its
 * place (`pts[0]`), facing, flip, scale and turn, and kept in step by every
 * change here. */

export const JOINTS = [
    'pelvis',
    'neck',
    'head',
    'shoulderL',
    'elbowL',
    'handL',
    'shoulderR',
    'elbowR',
    'handR',
    'hipL',
    'kneeL',
    'footL',
    'hipR',
    'kneeR',
    'footR',
] as const
export type JointName = (typeof JOINTS)[number]
export const HEAD = 2
/** Each joint's parent: a joint turns about it, with what hangs from it. */
export const PARENT = [-1, 0, 1, 1, 3, 4, 1, 6, 7, 0, 9, 10, 0, 12, 13]
/** Each bone's length, from its parent. */
const LENGTH = [
    0, 0.3, 0.1, 0.09, 0.15, 0.15, 0.09, 0.15, 0.15, 0.08, 0.23, 0.23, 0.08,
    0.23, 0.23,
]
/** The head's radius: the neck's bone ends at its middle. */
export const HEAD_RADIUS = 0.065
/** About half a 16:9 frame's height. */
export const DEFAULT_SCALE = 520

export const POSES: readonly PoseId[] = [
    'standing',
    'walking',
    'running',
    'sitting',
    'kneeling',
    'pointing',
    'armsCrossed',
    'lyingDown',
]
export const FACINGS: readonly Facing[] = [
    'front',
    'front34',
    'right',
    'back34',
    'back',
    'left',
]
/** Facing as a turn about the figure's upright, in degrees: front looks at
 *  the camera, right towards the frame's right. */
const YAW: Record<Facing, number> = {
    front: 0,
    front34: 45,
    right: 90,
    back34: 135,
    back: 180,
    left: -90,
}

const rad = (degrees: number): number => (degrees * Math.PI) / 180

/** Turned about the upright by `degrees`. */
function yaw(j: Vec, degrees: number): Vec {
    const a = rad(degrees)
    const c = Math.cos(a)
    const s = Math.sin(a)
    return [j[0] * c + j[2] * s, j[1], -j[0] * s + j[2] * c]
}

/** `v` turned by `angle` about the unit `axis` (Rodrigues). */
function turned(v: Vec, axis: Vec, cos: number, sin: number): Vec {
    return add(
        add(mul(v, cos), mul(cross(axis, v), sin)),
        mul(axis, dot(axis, v) * (1 - cos)),
    )
}

/* ---------- the ready poses: each bone's direction ---------- */

type Directions = Partial<Record<number, Vec>>

const STANDING: Directions = {
    1: [0, -1, 0],
    2: [0, -1, 0],
    3: [1, 0.15, 0],
    4: [0.12, 1, 0],
    5: [0.05, 1, 0],
    6: [-1, 0.15, 0],
    7: [-0.12, 1, 0],
    8: [-0.05, 1, 0],
    9: [1, 0.3, 0],
    10: [0.03, 1, 0],
    11: [0, 1, 0],
    12: [-1, 0.3, 0],
    13: [-0.03, 1, 0],
    14: [0, 1, 0],
}

const POSE_DIRECTIONS: Record<Exclude<PoseId, 'lyingDown'>, Directions> = {
    standing: {},
    walking: {
        4: [0.1, 1, -0.45],
        5: [0.05, 1, -0.2],
        7: [-0.1, 1, 0.45],
        8: [-0.05, 1, 0.6],
        10: [0.03, 1, 0.4],
        11: [0, 1, 0.1],
        13: [-0.03, 1, -0.4],
        14: [0, 1, -0.7],
    },
    running: {
        1: [0, -1, 0.25],
        2: [0, -1, 0.3],
        4: [0.1, 0.6, -0.8],
        5: [0.05, 0.3, 1],
        7: [-0.1, 0.7, 0.7],
        8: [-0.05, -0.6, 0.8],
        10: [0.03, 0.5, 0.9],
        11: [0, 1, -0.1],
        13: [-0.03, 1, -0.5],
        14: [0, 0.4, -1],
    },
    sitting: {
        4: [0.1, 1, 0.25],
        5: [0, 0.2, 1],
        7: [-0.1, 1, 0.25],
        8: [0, 0.2, 1],
        10: [0.03, 0.05, 1],
        11: [0, 1, 0],
        13: [-0.03, 0.05, 1],
        14: [0, 1, 0],
    },
    kneeling: {
        10: [0.03, 0.05, 1],
        11: [0, 1, 0],
        13: [-0.03, 1, 0],
        14: [0, 0.05, -1],
    },
    pointing: {
        7: [-1, -0.05, 0.2],
        8: [-1, -0.05, 0.2],
    },
    armsCrossed: {
        4: [0.25, 1, 0.4],
        5: [-1, -0.2, 0.35],
        7: [-0.25, 1, 0.4],
        8: [1, -0.2, 0.45],
    },
}

/** The joints for these bone directions, each bone its own length. */
function build(directions: Directions): Joint[] {
    const joints: Joint[] = [[0, 0, 0]]
    for (let i = 1; i < JOINTS.length; i++) {
        const way = unit(directions[i] ?? STANDING[i] ?? [0, 1, 0])
        joints.push(add(joints[PARENT[i]], mul(way, LENGTH[i])))
    }
    return joints
}

/** A ready pose's joints, as if facing front. */
export function poseJoints(pose: PoseId): Joint[] {
    if (pose === 'lyingDown')
        // Standing, laid on its side with the head to the left.
        return build({}).map(
            ([x, y, z], i): Joint => (i === 0 ? [0, 0, 0] : [y, -x, z]),
        )
    return build(POSE_DIRECTIONS[pose])
}

/* ---------- each kind of figure ---------- */

const bonesOf = (parent: readonly number[]): [number, number][] =>
    parent.flatMap((each, i) =>
        each < 0 ? [] : [[each, i] as [number, number]],
    )

interface Rig {
    parent: readonly number[]
    /** The lines it's drawn with, as pairs of joints. */
    bones: readonly [number, number][]
    head: number
    /** An animal's muzzle (or beak, or snout): where it looks. */
    muzzle?: number
    headRadius: number
    poses: readonly FigurePoseId[]
}
const shapeRig = (rig: ShapeRig): Rig => ({
    parent: SHAPES[rig].parent,
    bones: bonesOf(SHAPES[rig].parent),
    head: SHAPES[rig].head,
    muzzle: SHAPES[rig].muzzle,
    headRadius: SHAPES[rig].headRadius,
    poses: shapePoses(rig),
})
/** The kinds of figure, as the Figure tool's arrow lists them. */
export const FIGURE_RIGS: readonly FigureRig[] = [
    'person',
    'animal',
    'winged',
    'swimmer',
    'legless',
    'manyLegs',
    'tentacles',
]
const isShape = (rig: FigureRig): rig is ShapeRig =>
    rig !== 'person' && rig !== 'animal'
const RIGS: Record<FigureRig, Rig> = {
    person: {
        parent: PARENT,
        bones: bonesOf(PARENT),
        head: HEAD,
        headRadius: HEAD_RADIUS,
        poses: POSES,
    },
    animal: {
        parent: ANIMAL_PARENT,
        bones: bonesOf(ANIMAL_PARENT),
        head: ANIMAL_HEAD,
        muzzle: ANIMAL_MUZZLE,
        headRadius: ANIMAL_HEAD_RADIUS,
        poses: ANIMAL_POSES,
    },
    winged: shapeRig('winged'),
    swimmer: shapeRig('swimmer'),
    legless: shapeRig('legless'),
    manyLegs: shapeRig('manyLegs'),
    tentacles: shapeRig('tentacles'),
}
export const rigOf = (f: Pick<FigureStroke, 'rig'>): Rig => RIGS[f.rig]

/** The ready poses for a kind of figure. */
export const posesOf = (rig: FigureRig): readonly FigurePoseId[] =>
    RIGS[rig].poses

/** The parts an animal's stretch sliders lengthen; none for a person. */
export const stretchPartsOf = (rig: FigureRig): readonly StretchPart[] =>
    isShape(rig)
        ? SHAPES[rig].stretch
        : rig === 'animal'
          ? PROPORTION_PARTS
          : []

/** A ready pose's joints, for this figure's kind (and an animal's stretch). */
function rigPoseJoints(
    rig: FigureRig,
    pose: FigurePoseId,
    proportions?: Proportions,
): Joint[] | null {
    if (isShape(rig)) {
        const shape = shapePoses(rig).find((each) => each === pose)
        return shape ? shapePoseJoints(rig, shape, proportions) : null
    }
    if (rig === 'animal') {
        const animal = ANIMAL_POSES.find((each) => each === pose)
        return animal ? animalPoseJoints(animal, proportions) : null
    }
    const person = POSES.find((each) => each === pose)
    return person ? poseJoints(person) : null
}

/* ---------- from the body to the frame ---------- */

type Placed = Pick<FigureStroke, 'facing' | 'flip' | 'scale' | 'rot'>
type At = readonly [number, number] | readonly number[]

/** A point already turned to its facing, in the frame. */
function toFrame(f: Placed, at: At, [x, y]: Vec): [number, number] {
    const sx = (f.flip ? -x : x) * f.scale
    const sy = y * f.scale
    const a = rad(f.rot)
    const c = Math.cos(a)
    const s = Math.sin(a)
    return [at[0] + sx * c - sy * s, at[1] + sx * s + sy * c]
}

/** A point in the frame, back in the figure's turned body (no depth). */
function fromFrame(f: Placed, at: At, x: number, y: number): [number, number] {
    const a = rad(-f.rot)
    const c = Math.cos(a)
    const s = Math.sin(a)
    const dx = x - at[0]
    const dy = y - at[1]
    const bx = (dx * c - dy * s) / f.scale
    const by = (dx * s + dy * c) / f.scale
    return [f.flip ? -bx : bx, by]
}

const turnedJoints = (f: FigureStroke): Vec[] =>
    f.joints.map((j) => yaw(j, YAW[f.facing]))

/** Where the joints show in the frame, with the hips' middle at `at`. */
export function figurePoints(
    f: Placed & Pick<FigureStroke, 'joints'>,
    at: At,
): Point[] {
    return f.joints.map((j) => toFrame(f, at, yaw(j, YAW[f.facing])))
}

/** The figure with its `pts` worked out again, at `at` (where it is). */
export function placed(
    f: Omit<FigureStroke, 'pts'> & { pts?: Point[] },
    at: At = f.pts?.[0] ?? [0, 0],
): FigureStroke {
    return { ...f, pts: figurePoints(f, at) }
}

/** A standing figure: a person facing front, or an animal side on (another
 *  shape in its first ready pose). */
export function newFigure(base: {
    id: string
    at: [number, number]
    color: string
    size: number
    opacity: number
    rig?: FigureRig
}): FigureStroke {
    const common = {
        id: base.id,
        color: base.color,
        size: base.size,
        opacity: base.opacity,
        t: 'figure' as const,
        flip: false,
        scale: DEFAULT_SCALE,
        rot: 0,
        pose: 'standing' as const,
    }
    if (base.rig && isShape(base.rig)) {
        const pose = shapePoses(base.rig)[0]
        return placed(
            {
                ...common,
                rig: base.rig,
                joints: shapePoseJoints(base.rig, pose) ?? [],
                facing: 'right',
                pose,
                proportions: normalizeShapeProportions(base.rig, {}),
            },
            base.at,
        )
    }
    if (base.rig === 'animal')
        return placed(
            {
                ...common,
                rig: 'animal',
                joints: animalPoseJoints('standing'),
                facing: 'right',
                proportions: { ...DEFAULT_PROPORTIONS },
            },
            base.at,
        )
    return placed(
        {
            ...common,
            rig: 'person',
            joints: poseJoints('standing'),
            facing: 'front',
        },
        base.at,
    )
}

/** The head's radius in the frame. */
export const headRadius = (f: FigureStroke): number =>
    rigOf(f).headRadius * f.scale

/** The lines a stickman is drawn with, as pairs of joints: the neck's bone
 *  stops at the head's edge, where it's drawn. */
export const BONES: readonly [number, number][] = RIGS.person.bones

/** The mark on the head that shows which way it looks: the eyes that face
 *  the camera and the nose's tick when it isn't seen straight on. None
 *  from behind. An animal's muzzle shows where it looks: it has only eyes. */
export function faceMarks(f: FigureStroke): {
    eyes: [number, number][]
    nose: [[number, number], [number, number]] | null
} {
    if (f.rig !== 'person') return { eyes: animalEyes(f), nose: null }
    const at = f.pts[0]
    const j = turnedJoints(f)
    const head = j[HEAD]
    const up = unit(sub(head, j[1]))
    const ahead = yaw([0, 0, 1], YAW[f.facing])
    let side = unit(cross(up, ahead))
    if (length(side) < 0.5) side = [1, 0, 0]
    const r = HEAD_RADIUS
    const eyes: [number, number][] = []
    for (const sign of [1, -1]) {
        const offset = add(
            add(mul(side, 0.4 * sign * r), mul(up, 0.15 * r)),
            mul(ahead, 0.8 * r),
        )
        // Only the eyes on the near side of the head show.
        if (offset[2] > 0.2 * r) eyes.push(toFrame(f, at, add(head, offset)))
    }
    const across = Math.hypot(ahead[0], ahead[1])
    const nose: [[number, number], [number, number]] | null =
        across > 0.3
            ? [
                  toFrame(f, at, add(head, mul(ahead, r))),
                  toFrame(f, at, add(head, mul(ahead, r * 1.4))),
              ]
            : null
    return { eyes, nose }
}

/** An animal's eyes, either side of its head above the muzzle: the ones on
 *  the near side. */
function animalEyes(f: FigureStroke): [number, number][] {
    const rig = rigOf(f)
    const j = turnedJoints(f)
    const head = j[rig.head]
    const ahead = unit(sub(j[rig.muzzle ?? rig.head], head))
    let side = unit(cross([0, -1, 0], ahead))
    if (length(side) < 0.5) side = [1, 0, 0]
    const up = cross(ahead, side)
    const r = rig.headRadius
    const eyes: [number, number][] = []
    for (const sign of [1, -1]) {
        const offset = add(
            add(mul(side, 0.45 * sign * r), mul(up, 0.3 * r)),
            mul(ahead, 0.5 * r),
        )
        if (offset[2] > 0.2 * r)
            eyes.push(toFrame(f, f.pts[0], add(head, offset)))
    }
    return eyes
}

/* ---------- changes ---------- */

/** The joint whose dot is nearest `x, y`, within `reach`; -1 for none. */
export function jointAt(
    f: FigureStroke,
    x: number,
    y: number,
    reach: number,
): number {
    let best = -1
    let bestDistance = reach
    f.pts.forEach((p, i) => {
        const d = Math.hypot(p[0] - x, p[1] - y)
        if (d <= bestDistance) {
            best = i
            bestDistance = d
        }
    })
    return best
}

const hangsFrom = (
    parent: readonly number[],
    i: number,
    root: number,
): boolean => {
    for (let k = i; k >= 0; k = parent[k]) if (k === root) return true
    return false
}

/** The figure with joint `index` dragged towards `x, y` in the frame. The
 *  hips' middle moves the whole figure; any other joint turns its bone
 *  about its parent, with what hangs from it, keeping every bone's length:
 *  dragged nearer the parent than the bone is long, it bends towards the
 *  camera (or away, if it was). */
export function dragJoint(
    f: FigureStroke,
    index: number,
    x: number,
    y: number,
): FigureStroke {
    if (index === 0) return placed(f, [x, y])
    const parents = rigOf(f).parent
    const j = turnedJoints(f)
    const parent = j[parents[index]]
    const before = sub(j[index], parent)
    const bone = length(before)
    if (bone < 1e-9) return f
    const [qx, qy] = fromFrame(f, f.pts[0], x, y)
    const dx = qx - parent[0]
    const dy = qy - parent[1]
    const flat = Math.hypot(dx, dy)
    let after: Vec
    if (flat >= bone) after = [(dx * bone) / flat, (dy * bone) / flat, 0]
    else {
        const depth = Math.sqrt(bone * bone - flat * flat)
        after = [dx, dy, before[2] < 0 ? -depth : depth]
    }
    const from = unit(before)
    const to = unit(after)
    const cos = Math.max(-1, Math.min(1, dot(from, to)))
    let axis = cross(from, to)
    const sin = length(axis)
    if (sin < 1e-9) {
        if (cos > 0) return f
        // Straight back: about any line across the bone.
        axis = unit(
            cross(from, Math.abs(from[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]),
        )
    } else axis = mul(axis, 1 / sin)
    const moved = j.map((p, i) =>
        hangsFrom(parents, i, index)
            ? add(parent, turned(sub(p, parent), axis, cos, sin))
            : p,
    )
    const back = YAW[f.facing]
    return placed({
        ...f,
        joints: moved.map(
            (p, i): Joint => (i === 0 ? [0, 0, 0] : yaw(p, -back)),
        ),
        pose: undefined,
    })
}

/** In one of its kind's ready poses (an animal keeps its stretch). */
export function setPose(f: FigureStroke, pose: FigurePoseId): FigureStroke {
    const joints = rigPoseJoints(f.rig, pose, f.proportions)
    return joints ? placed({ ...f, joints, pose }) : f
}

/** An animal stretched: each part's bones keep their direction, so the
 *  pose, and a ready pose's name, stay. A part its shape hasn't is left
 *  out; a person doesn't stretch. */
export function stretchFigure(
    f: FigureStroke,
    change: Proportions,
): FigureStroke {
    const { rig } = f
    if (isShape(rig)) {
        const proportions = normalizeShapeProportions(rig, {
            ...f.proportions,
            ...change,
        })
        return placed({
            ...f,
            joints: stretchShapeJoints(rig, f.joints, proportions),
            proportions,
        })
    }
    if (rig !== 'animal') return f
    const proportions = normalizeProportions({
        ...(f.proportions ?? DEFAULT_PROPORTIONS),
        ...change,
    })
    return placed({
        ...f,
        joints: stretchJoints(f.joints, proportions),
        proportions,
    })
}

export const setFacing = (f: FigureStroke, facing: Facing): FigureStroke =>
    placed({ ...f, facing })

/** Which way it looks, in degrees about its upright as seen: a flipped
 *  figure looks the other way. */
const seenYaw = (f: Pick<FigureStroke, 'facing' | 'flip'>): number =>
    f.flip ? -YAW[f.facing] : YAW[f.facing]

const sameTurn = (a: number, b: number): boolean =>
    (((a - b) % 360) + 360) % 360 === 0

/** Spun round its upright by `steps` eighths of a turn (positive: towards
 *  the frame's right, as the spin ring is dragged right): to the next
 *  facing, flipped for the eighths only a flip has (three-quarter left).
 *  Its flip is kept whenever a facing gives that way, so its pose keeps
 *  its hands. */
export function spinFigure(f: FigureStroke, steps: number): FigureStroke {
    if (!steps) return f
    const target = seenYaw(f) + steps * 45
    for (const flip of [f.flip, !f.flip]) {
        const facing = FACINGS.find((each) =>
            sameTurn(flip ? -YAW[each] : YAW[each], target),
        )
        if (facing) return placed({ ...f, facing, flip })
    }
    return f
}

export const flipFigure = (f: FigureStroke): FigureStroke =>
    placed({ ...f, flip: !f.flip })

/** Turned by `degrees` (clockwise) about its hips. */
export const turnFigure = (f: FigureStroke, degrees: number): FigureStroke =>
    placed({ ...f, rot: ((((f.rot + degrees) % 360) + 540) % 360) - 180 })

/** `k` times as tall, about its hips. */
export const resizeFigure = (f: FigureStroke, k: number): FigureStroke =>
    placed({ ...f, scale: Math.min(Math.max(f.scale * k, 20), 6000) })

/** The figure moved, turned, scaled or mirrored as `fn` moves points (a
 *  selection's move, flip, or resize): its place, turn, scale and flip
 *  follow, so the pose stays as it was. */
export function transformFigure(
    f: FigureStroke,
    fn: (x: number, y: number) => [number, number],
): FigureStroke {
    const [x, y] = f.pts[0]
    const [ox, oy] = fn(x, y)
    const [ax, ay] = fn(x + 1, y)
    const [bx, by] = fn(x, y + 1)
    const a = ax - ox
    const b = ay - oy
    const c = bx - ox
    const d = by - oy
    const det = a * d - b * c
    const mirror = det < 0
    const k = Math.sqrt(Math.abs(det)) || 1
    // The turn of what's left once a mirror is taken out.
    const turn = (Math.atan2(mirror ? -b : b, mirror ? -a : a) * 180) / Math.PI
    return placed(
        {
            ...f,
            rot: turn + (mirror ? -f.rot : f.rot),
            flip: f.flip !== mirror,
            scale: f.scale * k,
        },
        [ox, oy],
    )
}

/* ---------- reading a stored drawing ---------- */

const isJoint = (q: unknown): q is Joint =>
    Array.isArray(q) && q.length === 3 && q.every((n) => Number.isFinite(n))
const finite = (v: unknown, fallback: number): number =>
    typeof v === 'number' && Number.isFinite(v) ? v : fallback

/** A stored figure made whole again, its `pts` worked out anew; null when
 *  its joints can't be read. */
export function normalizeFigure(
    s: Record<string, unknown> & { pts: Point[] },
): Omit<FigureStroke, 'id' | 'color' | 'size' | 'opacity'> | null {
    const rig: FigureRig =
        FIGURE_RIGS.find((each) => each === s.rig) ?? 'person'
    const count = rigOf({ rig }).parent.length
    const joints = Array.isArray(s.joints) ? s.joints : []
    if (joints.length !== count || !joints.every(isJoint)) return null
    const facing = FACINGS.find((each) => each === s.facing) ?? 'front'
    const pose = posesOf(rig).find((each) => each === s.pose)
    const species = cleanSpecies(s.species)
    const figure = {
        t: 'figure' as const,
        rig,
        joints: joints.map((j): Joint => [j[0], j[1], j[2]]),
        facing,
        flip: s.flip === true,
        scale: Math.min(Math.max(finite(s.scale, DEFAULT_SCALE), 20), 6000),
        rot: finite(s.rot, 0),
        ...(pose ? { pose } : {}),
        ...(rig !== 'person' && species ? { species } : {}),
        ...(isShape(rig)
            ? { proportions: normalizeShapeProportions(rig, s.proportions) }
            : rig === 'animal'
              ? { proportions: normalizeProportions(s.proportions) }
              : {}),
    }
    return { ...figure, pts: figurePoints(figure, s.pts[0]) }
}

/** What the Figure tool's options change on a picked figure. */
export type FigureChange =
    | { pose: FigurePoseId }
    | { facing: Facing }
    | { flip: true }
    | { turn: number }
    | { resize: number }
    | { stretch: Proportions }
    | { species: string }

/** The longest "Which animal" kept. */
export const SPECIES_MAX = 60

/** What's typed in "Which animal", trimmed and cut to the longest kept;
 *  undefined when there's nothing. */
export const cleanSpecies = (v: unknown): string | undefined =>
    typeof v === 'string'
        ? v.trim().slice(0, SPECIES_MAX).trim() || undefined
        : undefined

/** An animal said to be this one; emptied, any animal of its shape. A
 *  person has none. */
export function setSpecies(f: FigureStroke, typed: string): FigureStroke {
    const species = cleanSpecies(typed)
    if (f.rig === 'person' || species === f.species) return f
    const next = { ...f, species }
    if (!species) delete next.species
    return next
}

export function changeFigure(f: FigureStroke, change: FigureChange) {
    if ('pose' in change) return setPose(f, change.pose)
    if ('species' in change) return setSpecies(f, change.species)
    if ('stretch' in change) return stretchFigure(f, change.stretch)
    if ('facing' in change) return setFacing(f, change.facing)
    if ('flip' in change) return flipFigure(f)
    if ('turn' in change) return turnFigure(f, change.turn)
    return resizeFigure(f, change.resize)
}
