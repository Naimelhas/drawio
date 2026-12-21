import { useEffect, useEffectEvent, useRef, useState } from 'react'

import { savedMeanwhileBy, saveShotSketch } from '@/entities/shot-drawing'

/** The pause after a change before the sketch saves by itself. */
export const SKETCH_SAVE_PAUSE_MS = 800

export type SketchSaveState =
    | { kind: 'saved' }
    | { kind: 'saving' }
    | { kind: 'failed' }
    /** Someone else saved the sketch since it was opened: this one isn't
     *  saved any more (blank `by` when their account is gone). */
    | { kind: 'savedMeanwhile'; by: string }

/**
 * Saves Draw a shot's sketch by itself, a moment after each change, one save
 * at a time, from the version it was opened at; `flush` saves what's waiting
 * straight away (going back). Stops once someone else saved it meanwhile.
 */
export function useSketchSave(
    projectId: string,
    shotId: string,
    openedVersion: number,
) {
    const [state, setState] = useState<SketchSaveState>({ kind: 'saved' })
    const version = useRef(openedVersion)
    const waiting = useRef<{ sketch: unknown } | null>(null)
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
    const running = useRef<Promise<void> | null>(null)
    const stopped = useRef(false)

    const run = async (): Promise<void> => {
        if (running.current) return running.current
        const next = waiting.current
        if (!next || stopped.current) return
        waiting.current = null
        setState({ kind: 'saving' })
        let saved = false
        running.current = saveShotSketch(
            projectId,
            shotId,
            next.sketch,
            version.current,
        ).then(
            (newVersion) => {
                saved = true
                version.current = newVersion
                if (!waiting.current) setState({ kind: 'saved' })
            },
            (error: unknown) => {
                const by = savedMeanwhileBy(error)
                if (by !== null) {
                    stopped.current = true
                    setState({ kind: 'savedMeanwhile', by })
                } else {
                    // Tried again with the next change, or on going back.
                    waiting.current ??= next
                    setState({ kind: 'failed' })
                }
            },
        )
        await running.current
        running.current = null
        // A change made while it saved, saved next (a failed one waits).
        if (saved && waiting.current && !timer.current) await run()
    }

    const flush = async () => {
        if (timer.current) clearTimeout(timer.current)
        timer.current = null
        await running.current
        await run()
    }

    const save = (sketch: unknown) => {
        if (stopped.current) return
        waiting.current = { sketch }
        if (timer.current) clearTimeout(timer.current)
        timer.current = setTimeout(() => {
            timer.current = null
            void run()
        }, SKETCH_SAVE_PAUSE_MS)
    }

    // What's waiting is saved when the screen goes, however it goes.
    const saveWaiting = useEffectEvent(() => {
        if (timer.current) {
            clearTimeout(timer.current)
            timer.current = null
            void run()
        }
    })
    useEffect(() => () => saveWaiting(), [])
    // And when the page closes or is hidden, so the last line is kept.
    useEffect(() => {
        const hidden = () => {
            if (document.visibilityState === 'hidden') saveWaiting()
        }
        window.addEventListener('pagehide', saveWaiting)
        document.addEventListener('visibilitychange', hidden)
        return () => {
            window.removeEventListener('pagehide', saveWaiting)
            document.removeEventListener('visibilitychange', hidden)
        }
    }, [])

    return { state, save, flush }
}
