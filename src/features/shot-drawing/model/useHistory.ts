import { useState } from 'react'

export interface History<T> {
    present: T
    canUndo: boolean
    canRedo: boolean
    /** Replaces the present. `record: false` skips the undo stack (dragging a
     *  slider, for example). */
    commit: (next: T | ((prev: T) => T), options?: { record?: boolean }) => void
    undo: () => void
    redo: () => void
    /** Starts over from `next`, with nothing to undo. */
    reset: (next: T) => void
    /** How many changes went onto the undo stack (not undo, redo or reset):
     *  a shared Undo watches it to add each one to its own list. */
    recorded: number
}

/** Undo over immutable snapshots, which share what didn't change. */
export function useHistory<T>(initial: () => T, limit = 80): History<T> {
    const [state, setState] = useState(() => ({
        past: [] as T[],
        present: initial(),
        future: [] as T[],
        recorded: 0,
    }))

    const commit: History<T>['commit'] = (next, options) =>
        setState((s) => {
            const value =
                typeof next === 'function'
                    ? (next as (prev: T) => T)(s.present)
                    : next
            if (value === s.present) return s
            if (options?.record === false) return { ...s, present: value }
            return {
                past: [...s.past, s.present].slice(-limit),
                present: value,
                future: [],
                recorded: s.recorded + 1,
            }
        })

    const undo = () =>
        setState((s) =>
            s.past.length
                ? {
                      ...s,
                      past: s.past.slice(0, -1),
                      present: s.past[s.past.length - 1],
                      future: [s.present, ...s.future],
                  }
                : s,
        )

    const redo = () =>
        setState((s) =>
            s.future.length
                ? {
                      ...s,
                      past: [...s.past, s.present],
                      present: s.future[0],
                      future: s.future.slice(1),
                  }
                : s,
        )

    const reset = (next: T) =>
        setState((s) => ({ ...s, past: [], present: next, future: [] }))

    return {
        present: state.present,
        canUndo: state.past.length > 0,
        canRedo: state.future.length > 0,
        commit,
        undo,
        redo,
        reset,
        recorded: state.recorded,
    }
}
