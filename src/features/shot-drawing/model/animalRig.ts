import type { AnimalPoseId, Joint, Proportions, StretchPart } from './types'
import { add, length, mul, sub, unit, type Vec } from './vec'

/* A posable four-legged animal: the same kind of figure as the stickman
 * (`figureRig.ts`), with its own bones. Facing front it looks at the camera,
 * its body running away from it; facing right it's seen side on. Its
 * stretch (`Proportions`) makes it a dog, a horse or a creature of its own:
 * each part's bones are their usual length times it. */

export const ANIMAL_JOINTS = [
    'hips',
    'spine',
    'chest',
    'neck',
    'head',
    'muzzle',
    'tail',
    'tailMid',
    'tailTip',
    'elbowL',
    'wristL',
    'pawFrontL',
    'elbowR',
    'wristR',
    'pawFrontR',
    'kneeL',
    'hockL',
    'pawBackL',
    'kneeR',
    'hockR',
    'pawBackR',
] as const
export const ANIMAL_HEAD = 4
export const ANIMAL_MUZZLE = 5
/** Each joint's parent: the front legs hang from the chest, the back legs
 *  and the tail from the hips. */
export const ANIMAL_PARENT = [
    -1, 0, 1, 2, 3, 4, 0, 6, 7, 2, 9, 10, 2, 12, 13, 0, 15, 16, 0, 18, 19,
]
/** Each bone's usual length, from its parent. */
const LENGTH = [
    0, 0.2, 0.2, 0.16, 0.06, 0.1, 0.1, 0.1, 0.1, 0.16, 0.14, 0.06, 0.16, 0.14,
    0.06, 0.16, 0.14, 0.06, 0.16, 0.14, 0.06,
]
/** Which part's stretch each bone takes; the head keeps its size. */
const PART: (StretchPart | null)[] = [
    null,
    'body',
    'body',
    'neck',
    null,
    null,
    'tail',
    'tail',
    'tail',
    ...Array<StretchPart>(12).fill('legs'),
]
export const ANIMAL_HEAD_RADIUS = 0.05

export const ANIMAL_POSES: readonly AnimalPoseId[] = [
    'standing',
    'walking',
    'running',
    'sitting',
    'lying',
    'jumping',
]

export const PROPORTION_PARTS: readonly StretchPart[] = [
    'body',
    'legs',
    'neck',
    'tail',
]
export const STRETCH_MIN = 0.5
export const STRETCH_MAX = 2
export const DEFAULT_PROPORTIONS: Proportions = {
    body: 1,
    legs: 1,
    neck: 1,
    tail: 1,
}

/** Each bone's length with this stretch. */
export const animalLengths = (p: Proportions): number[] =>
    LENGTH.map((each, i) => each * (PART[i] ? (p[PART[i]] ?? 1) : 1))

/* ---------- the ready poses: each bone's direction ---------- */

type Directions = Partial<Record<number, Vec>>

const STANDING: Directions = {
    1: [0, 0, 1],
    2: [0, 0, 1],
    3: [0, -1, 0.7],
    4: [0, -0.3, 1],
    5: [0, 0.35, 1],
    6: [0, -0.5, -1],
    7: [0, 0.2, -1],
    8: [0, 0.6, -1],
    9: [0.3, 1, 0],
    10: [0, 1, 0],
    11: [0, 0.3, 1],
    12: [-0.3, 1, 0],
    13: [0, 1, 0],
    14: [0, 0.3, 1],
    15: [0.3, 1, 0.25],
    16: [0, 1, -0.35],
    17: [0, 0.3, 1],
    18: [-0.3, 1, 0.25],
    19: [0, 1, -0.35],
    20: [0, 0.3, 1],
}

const POSE_DIRECTIONS: Record<AnimalPoseId, Directions> = {
    standing: {},
    walking: {
        6: [0, -0.3, -1],
        9: [0.3, 1, 0.35],
        10: [0, 1, 0.1],
        12: [-0.3, 1, -0.3],
        13: [0, 1, -0.2],
        15: [0.3, 1, -0.1],
        16: [0, 1, -0.5],
        18: [-0.3, 1, 0.5],
        19: [0, 1, -0.1],
    },
    running: {
        3: [0, -0.6, 1],
        4: [0, -0.1, 1],
        6: [0, -0.1, -1],
        7: [0, 0, -1],
        8: [0, 0.1, -1],
        9: [0.3, 0.5, 1],
        10: [0, 0.3, 1],
        11: [0, 0.6, 1],
        12: [-0.3, 0.7, 0.8],
        13: [0, 0.6, 0.9],
        14: [0, 0.6, 1],
        15: [0.3, 0.6, -1],
        16: [0, 0.3, -1],
        17: [0, 0.3, -1],
        18: [-0.3, 0.7, -0.8],
        19: [0, 0.5, -1],
        20: [0, 0.3, -1],
    },
    sitting: {
        1: [0, -0.5, 0.85],
        2: [0, -0.6, 0.8],
        3: [0, -1, 0.4],
        6: [0, 0.3, -1],
        7: [0, 0.1, -1],
        8: [0, 0, -1],
        9: [0.25, 1, 0.1],
        12: [-0.25, 1, 0.1],
        15: [0.3, 0.2, 1],
        16: [0, 0.3, -1],
        17: [0, 0.2, 1],
        18: [-0.3, 0.2, 1],
        19: [0, 0.3, -1],
        20: [0, 0.2, 1],
    },
    lying: {
        3: [0, -1, 0.5],
        6: [0, 0.5, -1],
        7: [0, 0.1, -1],
        8: [0, 0, -1],
        9: [0.35, 0.5, 0.4],
        10: [0, 0, 1],
        11: [0, 0, 1],
        12: [-0.35, 0.5, 0.4],
        13: [0, 0, 1],
        14: [0, 0, 1],
        15: [0.4, 0.4, 0.5],
        16: [0, 0.1, -1],
        17: [0, 0, -1],
        18: [-0.4, 0.4, 0.5],
        19: [0, 0.1, -1],
        20: [0, 0, -1],
    },
    jumping: {
        1: [0, -0.25, 1],
        2: [0, -0.3, 1],
        3: [0, -0.8, 1],
        6: [0, -0.4, -1],
        7: [0, -0.1, -1],
        8: [0, 0.2, -1],
        9: [0.3, 0.6, 0.8],
        10: [0, 0.8, -0.6],
        11: [0, 0.3, 1],
        12: [-0.3, 0.6, 0.8],
        13: [0, 0.8, -0.6],
        14: [0, 0.3, 1],
        15: [0.3, 0.5, -1],
        16: [0, 0.2, -1],
        17: [0, 0, -1],
        18: [-0.3, 0.5, -1],
        19: [0, 0.2, -1],
        20: [0, 0, -1],
    },
}

/** The joints for these bone directions, each bone its length. */
function build(directions: Directions, lengths: number[]): Joint[] {
    const joints: Joint[] = [[0, 0, 0]]
    for (let i = 1; i < ANIMAL_JOINTS.length; i++) {
        const way = unit(directions[i] ?? STANDING[i] ?? [0, 1, 0])
        joints.push(add(joints[ANIMAL_PARENT[i]], mul(way, lengths[i])))
    }
    return joints
}

/** A ready pose's joints with this stretch, as if facing front. */
export const animalPoseJoints = (
    pose: AnimalPoseId,
    p: Proportions = DEFAULT_PROPORTIONS,
): Joint[] => build(POSE_DIRECTIONS[pose], animalLengths(p))

/** The same pose with another stretch: every bone keeps its direction. */
export function stretchJoints(joints: Joint[], p: Proportions): Joint[] {
    const directions: Directions = {}
    for (let i = 1; i < joints.length; i++) {
        const bone = sub(joints[i], joints[ANIMAL_PARENT[i]])
        if (length(bone) > 1e-9) directions[i] = bone
    }
    return build(directions, animalLengths(p))
}

export const clampStretch = (v: unknown): number =>
    typeof v === 'number' && Number.isFinite(v)
        ? Math.min(Math.max(v, STRETCH_MIN), STRETCH_MAX)
        : 1

/** A stored stretch made whole, each part within the sliders' reach. */
export function normalizeProportions(v: unknown): Proportions {
    const read = (v && typeof v === 'object' ? v : {}) as Record<
        string,
        unknown
    >
    return {
        body: clampStretch(read.body),
        legs: clampStretch(read.legs),
        neck: clampStretch(read.neck),
        tail: clampStretch(read.tail),
    }
}
