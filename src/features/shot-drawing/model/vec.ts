import type { Joint } from './types'

/** Small sums on points in a figure's body. */

export type Vec = Joint
export const add = (a: Vec, b: Vec): Vec => [
    a[0] + b[0],
    a[1] + b[1],
    a[2] + b[2],
]
export const sub = (a: Vec, b: Vec): Vec => [
    a[0] - b[0],
    a[1] - b[1],
    a[2] - b[2],
]
export const mul = (a: Vec, k: number): Vec => [a[0] * k, a[1] * k, a[2] * k]
export const dot = (a: Vec, b: Vec): number =>
    a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const cross = (a: Vec, b: Vec): Vec => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
]
export const length = (a: Vec): number => Math.hypot(a[0], a[1], a[2])
export const unit = (a: Vec): Vec => {
    const n = length(a)
    return n > 1e-9 ? mul(a, 1 / n) : [0, 0, 0]
}
