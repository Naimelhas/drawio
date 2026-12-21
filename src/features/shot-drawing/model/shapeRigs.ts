import { clampStretch } from './animalRig'
import type {
    Joint,
    Proportions,
    ShapePoseId,
    ShapeRig,
    StretchPart,
} from './types'
import { add, length, mul, sub, unit, type Vec } from './vec'

/* The animal shapes beyond the four-legged one (`animalRig.ts`): a Winged
 * biped (birds, bats), a Fin swimmer (fish, sharks, whales), Limbless
 * (snakes, eels, worms), Many legs (insects, spiders, crabs) and Soft arms
 * (octopuses, squid, jellyfish). Each is the
 * same kind of figure as the stickman (`figureRig.ts`), with its own bones,
 * written in the same body: x to its left, y down, z towards its head, so
 * facing front it looks at the camera and facing right it's seen side on.
 * Its head is a circle on `head`; `muzzle` (the beak, the snout) shows
 * which way it looks. Its stretch (`Proportions`, its own parts only)
 * makes each part's bones their usual length times it: more spine for a
 * longer snake, longer arms for an octopus. */

type Directions = Partial<Record<number, Vec>>

interface ShapeDef {
    joints: readonly string[]
    /** Each joint's parent. */
    parent: readonly number[]
    /** Each bone's length, from its parent. */
    length: readonly number[]
    /** The parts its stretch sliders lengthen, in their order. */
    stretch: readonly StretchPart[]
    /** Which part's stretch each bone takes; the head keeps its size. */
    part: readonly (StretchPart | null)[]
    head: number
    muzzle: number
    headRadius: number
    /** Its ready poses, the first the one it's put down in: each bone's
     *  direction (a bone a pose leaves out points as in the first). */
    poses: Partial<Record<ShapePoseId, Directions>>
}

/** Each of `count` bones' part: the bones listed for it, the others none. */
function partsOf(
    count: number,
    bones: Partial<Record<StretchPart, readonly number[]>>,
): (StretchPart | null)[] {
    const part: (StretchPart | null)[] = Array<null>(count).fill(null)
    for (const [name, list] of Object.entries(bones) as [
        StretchPart,
        readonly number[],
    ][])
        for (const i of list) part[i] = name
    return part
}
const range = (from: number, to: number) =>
    Array.from({ length: to - from + 1 }, (_, i) => from + i)

const WINGED: ShapeDef = {
    joints: [
        'hips',
        'chest',
        'neck',
        'head',
        'beak',
        'tail',
        'tailTip',
        'wingElbowL',
        'wingWristL',
        'wingTipL',
        'wingElbowR',
        'wingWristR',
        'wingTipR',
        'kneeL',
        'ankleL',
        'toeL',
        'kneeR',
        'ankleR',
        'toeR',
    ],
    // The wings hang from the chest, the tail and the legs from the hips.
    parent: [-1, 0, 1, 2, 3, 0, 5, 1, 7, 8, 1, 10, 11, 0, 13, 14, 0, 16, 17],
    length: [
        0, 0.07, 0.07, 0.05, 0.06, 0.07, 0.07, 0.09, 0.08, 0.07, 0.09, 0.08,
        0.07, 0.08, 0.06, 0.04, 0.08, 0.06, 0.04,
    ],
    stretch: ['wings', 'legs', 'body', 'neck', 'tail'],
    part: partsOf(19, {
        body: [1],
        neck: [2],
        tail: [5, 6],
        wings: range(7, 12),
        legs: range(13, 18),
    }),
    head: 3,
    muzzle: 4,
    headRadius: 0.035,
    poses: {
        // As drawn: standing, wings raised.
        standing: {
            1: [0, -0.4, 1],
            2: [0, -1, 0.6],
            3: [0, -0.5, 1],
            4: [0, 0.05, 1],
            5: [0, 0.1, -1],
            6: [0, 0.3, -1],
            7: [0.3, -1, -0.8],
            8: [0.1, -1, -0.8],
            9: [0, -0.3, -1],
            10: [-0.3, -0.5, -1],
            11: [-0.1, -0.3, -1],
            12: [0, 0.2, -1],
            13: [0.2, 1, -0.8],
            14: [0, 1, 0.1],
            15: [0, 0.1, 1],
            16: [-0.2, 1, 0],
            17: [0, 1, 0.4],
            18: [0, 0, 1],
        },
        // Level, its wings up and out, its legs tucked back.
        flying: {
            1: [0, -0.1, 1],
            2: [0, -0.4, 1],
            3: [0, -0.1, 1],
            4: [0, 0.1, 1],
            5: [0, 0, -1],
            6: [0, 0.1, -1],
            7: [0.7, -1, 0.1],
            8: [0.6, -0.5, -0.3],
            9: [0.2, -0.1, -1],
            10: [-0.7, -1, 0.1],
            11: [-0.6, -0.5, -0.3],
            12: [-0.2, -0.1, -1],
            13: [0.2, 0.5, -1],
            14: [0, 0.2, -1],
            15: [0, 0.1, -1],
            16: [-0.2, 0.5, -1],
            17: [0, 0.2, -1],
            18: [0, 0.1, -1],
        },
        // Standing, its wings down along its sides.
        wingsFolded: {
            7: [0.3, 0.6, -0.6],
            8: [0.1, -0.2, -1],
            9: [0, 0.3, -1],
            10: [-0.3, 0.6, -0.6],
            11: [-0.1, -0.2, -1],
            12: [0, 0.3, -1],
        },
    },
}

const SWIMMER: ShapeDef = {
    joints: [
        'body',
        'gills',
        'head',
        'snout',
        'tailBase',
        'tailMid',
        'tailUpper',
        'tailLower',
        'dorsalFin',
        'finL',
        'finR',
    ],
    // The tail and the top fin hang from the body, the side fins from
    // behind the head.
    parent: [-1, 0, 1, 2, 0, 4, 5, 5, 0, 1, 1],
    length: [0, 0.12, 0.06, 0.07, 0.12, 0.1, 0.08, 0.08, 0.09, 0.07, 0.07],
    stretch: ['body', 'tail', 'fins'],
    part: partsOf(11, { body: [1, 4], tail: [5, 6, 7], fins: [8, 9, 10] }),
    head: 2,
    muzzle: 3,
    headRadius: 0.05,
    poses: {
        swimming: {
            1: [0, 0, 1],
            2: [0, 0, 1],
            3: [0, 0.1, 1],
            4: [0, 0, -1],
            5: [0, 0, -1],
            6: [0, -1, -0.8],
            7: [0, 1, -0.8],
            8: [0, -1, -0.5],
            9: [0.5, 1, -0.8],
            10: [-0.5, 1, -0.8],
        },
        // Its body bent in a curve, head and tail swung to its left.
        turning: {
            1: [0.4, 0, 1],
            2: [0.8, 0, 1],
            3: [1, 0.1, 0.5],
            4: [0.4, 0, -1],
            5: [0.8, 0, -1],
            6: [0.8, -1, -0.6],
            7: [0.8, 1, -0.6],
            9: [0.9, 1, -0.3],
            10: [-0.2, 1, -0.8],
        },
    },
}

const LIMBLESS: ShapeDef = {
    joints: [
        'body',
        'neck',
        'throat',
        'head',
        'snout',
        'tail1',
        'tail2',
        'tail3',
        'tailTip',
    ],
    // A spine both ways from its middle: the head one way, the tail the
    // other.
    parent: [-1, 0, 1, 2, 3, 0, 5, 6, 7],
    length: [0, 0.08, 0.08, 0.06, 0.05, 0.08, 0.08, 0.08, 0.08],
    stretch: ['spine'],
    part: partsOf(9, { spine: [1, 2, 5, 6, 7, 8] }),
    head: 3,
    muzzle: 4,
    headRadius: 0.03,
    poses: {
        // In waves along the ground, the head a little raised.
        slithering: {
            1: [0, -0.5, 1],
            2: [0, 0.5, 1],
            3: [0, -0.4, 1],
            4: [0, 0.1, 1],
            5: [0, 0.5, -1],
            6: [0, -0.5, -1],
            7: [0, 0.5, -1],
            8: [0, -0.3, -1],
        },
        // Its tail in a ring on the ground, its head raised over it.
        coiled: {
            1: [0, -1, 0.3],
            2: [0, -0.6, 1],
            3: [0, 0, 1],
            4: [0, 0.1, 1],
            5: [0.7, 0, -0.7],
            6: [-0.7, 0, -0.7],
            7: [-0.7, 0, 0.7],
            8: [0.5, 0, 0.8],
        },
        // As a cobra: its front half up, its tail along the ground.
        raised: {
            1: [0, -1, 0.2],
            2: [0, -1, 0.4],
            3: [0, -0.2, 1],
            4: [0, 0.1, 1],
            5: [0, 0, -1],
            6: [0.3, 0, -1],
            7: [-0.3, 0, -1],
            8: [0, 0, -1],
        },
    },
}

/** Its legs: front, middle and back pairs, each a knee and a foot. */
const MANY_LEGS_LEGS = ['1', '2', '3'].flatMap((pair) =>
    ['L', 'R'].flatMap((side) => [`knee${pair}${side}`, `foot${pair}${side}`]),
)
const MANY_LEGS: ShapeDef = {
    joints: [
        'thorax',
        'head',
        'jaws',
        'abdomen',
        'abdomenTip',
        ...MANY_LEGS_LEGS,
    ],
    // The head and the abdomen either side of the thorax, every leg from it.
    parent: [-1, 0, 1, 0, 3, 0, 5, 0, 7, 0, 9, 0, 11, 0, 13, 0, 15],
    length: [
        0, 0.06, 0.05, 0.08, 0.07, 0.08, 0.1, 0.08, 0.1, 0.08, 0.1, 0.08, 0.1,
        0.08, 0.1, 0.08, 0.1,
    ],
    stretch: ['legs', 'body'],
    part: partsOf(17, { body: [3, 4], legs: range(5, 16) }),
    head: 1,
    muzzle: 2,
    headRadius: 0.03,
    poses: {
        // Each knee up and out, each foot down to the ground: the front
        // pair reaching ahead, the back pair behind.
        standing: {
            1: [0, -0.2, 1],
            2: [0, 0.2, 1],
            3: [0, 0.1, -1],
            4: [0, 0.3, -1],
            5: [0.6, -0.6, 0.6],
            6: [0.2, 1, 0.4],
            7: [-0.6, -0.6, 0.5],
            8: [-0.2, 1, 0.5],
            9: [0.8, -0.6, 0.05],
            10: [0.2, 1, 0],
            11: [-0.8, -0.6, -0.05],
            12: [-0.2, 1, 0.1],
            13: [0.6, -0.6, -0.6],
            14: [0.2, 1, -0.4],
            15: [-0.6, -0.6, -0.5],
            16: [-0.2, 1, -0.5],
        },
        // Mid-step: the front left, middle right and back left legs
        // lifted and reaching forward, the others pushing back.
        walking: {
            5: [0.6, -0.8, 0.8],
            6: [0.2, 0.8, 0.8],
            7: [-0.6, -0.6, 0.3],
            8: [-0.2, 1, 0.2],
            9: [0.8, -0.6, -0.2],
            10: [0.2, 1, -0.3],
            11: [-0.8, -0.8, 0.3],
            12: [-0.2, 0.8, 0.5],
            13: [0.6, -0.8, -0.3],
            14: [0.2, 0.8, -0.1],
            15: [-0.6, -0.6, -0.7],
            16: [-0.2, 1, -0.7],
        },
    },
}

/** How many arms, and how many joints each. */
const ARMS = 8
const ARM_JOINTS = 3
/** Each arm's way out from the body, round it. */
const armOut = (arm: number): [number, number] => {
    const a = (arm * 2 * Math.PI) / ARMS
    return [Math.cos(a), Math.sin(a)]
}
/** An arm's bones in turn, as how far out and how far down each goes. */
type ArmBones = readonly (readonly [number, number])[]
const ARM_FLOATING: ArmBones = [
    [0.6, 1],
    [0.3, 1],
    [0.6, 0.6],
]
/** Drawn in close under it, as a squid jets along. */
const ARM_SWIMMING: ArmBones = [
    [0.3, 1],
    [0.05, 1],
    [0, 1],
]
/** Out ahead of it, their ends curling up. */
const ARM_REACHING: ArmBones = [
    [0.8, 0.4],
    [1, 0],
    [1, -0.4],
]
/** Every arm's bones' directions, each arm's from `bones(arm)`. */
const armDirections = (bones: (arm: number) => ArmBones): Directions =>
    Object.fromEntries(
        Array.from({ length: ARMS }, (_, arm) => {
            const [x, z] = armOut(arm)
            return bones(arm).map(([out, down], k): [number, Vec] => [
                3 + arm * ARM_JOINTS + k,
                [x * out, down, z * out],
            ])
        }).flat(),
    )
const SOFT_ARMS: ShapeDef = {
    joints: [
        'body',
        'head',
        'eyes',
        ...Array.from({ length: ARMS }, (_, arm) =>
            Array.from(
                { length: ARM_JOINTS },
                (_joint, k) => `arm${arm + 1}.${k + 1}`,
            ),
        ).flat(),
    ],
    // The head over the body, every arm from under it.
    parent: [
        -1,
        0,
        1,
        ...Array.from({ length: ARMS }, (_, arm) =>
            Array.from({ length: ARM_JOINTS }, (_joint, k) =>
                k === 0 ? 0 : 3 + arm * ARM_JOINTS + k - 1,
            ),
        ).flat(),
    ],
    length: [
        0,
        0.1,
        0.05,
        ...Array.from({ length: ARMS }, () => [0.08, 0.07, 0.06]).flat(),
    ],
    stretch: ['arms'],
    part: partsOf(3 + ARMS * ARM_JOINTS, {
        arms: range(3, 2 + ARMS * ARM_JOINTS),
    }),
    head: 1,
    // Inside the head, so it shows only as where the eyes look.
    muzzle: 2,
    headRadius: 0.07,
    poses: {
        // Arms hanging, spread round it, their ends curling out.
        floating: {
            1: [0, -1, 0],
            2: [0, 0, 1],
            ...armDirections(() => ARM_FLOATING),
        },
        // Its head leading upwards, its arms trailing together under it.
        swimming: {
            1: [0, -1, -0.2],
            ...armDirections(() => ARM_SWIMMING),
        },
        // The arms on its front reaching out ahead, the others hanging.
        reaching: armDirections((arm) =>
            armOut(arm)[1] > 0.5 ? ARM_REACHING : ARM_FLOATING,
        ),
    },
}

export const SHAPES: Record<ShapeRig, ShapeDef> = {
    winged: WINGED,
    swimmer: SWIMMER,
    legless: LIMBLESS,
    manyLegs: MANY_LEGS,
    tentacles: SOFT_ARMS,
}

/** A shape's ready poses, the one it's put down in first. */
export const shapePoses = (rig: ShapeRig): ShapePoseId[] =>
    Object.keys(SHAPES[rig].poses) as ShapePoseId[]

/** Each bone's length with this stretch. */
export function shapeLengths(rig: ShapeRig, p: Proportions = {}): number[] {
    const def = SHAPES[rig]
    return def.length.map((each, i) => {
        const part = def.part[i]
        return each * (part ? (p[part] ?? 1) : 1)
    })
}

/** Its joints from each bone's direction (a bone left out points as in its
 *  first pose) and length. */
function build(rig: ShapeRig, directions: Directions, lengths: number[]) {
    const def = SHAPES[rig]
    const first = def.poses[shapePoses(rig)[0]] ?? {}
    const joints: Joint[] = [[0, 0, 0]]
    for (let i = 1; i < def.joints.length; i++) {
        const way = unit(directions[i] ?? first[i] ?? [0, 1, 0])
        joints.push(add(joints[def.parent[i]], mul(way, lengths[i])))
    }
    return joints
}

/** A ready pose's joints with this stretch, as if facing front; null for
 *  one it hasn't. */
export function shapePoseJoints(
    rig: ShapeRig,
    pose: ShapePoseId,
    p?: Proportions,
): Joint[] | null {
    const directions = SHAPES[rig].poses[pose]
    return directions ? build(rig, directions, shapeLengths(rig, p)) : null
}

/** The same pose with another stretch: every bone keeps its direction. */
export function stretchShapeJoints(
    rig: ShapeRig,
    joints: Joint[],
    p: Proportions,
): Joint[] {
    const { parent } = SHAPES[rig]
    const directions: Directions = {}
    for (let i = 1; i < joints.length; i++) {
        const bone = sub(joints[i], joints[parent[i]])
        if (length(bone) > 1e-9) directions[i] = bone
    }
    return build(rig, directions, shapeLengths(rig, p))
}

/** A stored stretch made whole: just its shape's parts, each within the
 *  sliders' reach. */
export function normalizeShapeProportions(
    rig: ShapeRig,
    v: unknown,
): Proportions {
    const read = (v && typeof v === 'object' ? v : {}) as Record<
        string,
        unknown
    >
    return Object.fromEntries(
        SHAPES[rig].stretch.map((part) => [part, clampStretch(read[part])]),
    )
}
