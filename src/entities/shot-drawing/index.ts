import { useEffect, useState } from 'react'

import { canKeepDrawings, keepDrawing, readKeptDrawing } from './keptDrawing'

// Where the drawing is kept: this browser (keptDrawing.ts), with the same
// shapes the drawing screen saves through. There's one drawing; the ids
// it's asked for are the screen's, unused here.

type KeptSketch = {
    version: number
    updatedBy: string
    sketch: unknown
}

const EMPTY: KeptSketch = { version: 0, updatedBy: '', sketch: null }

type SketchQuery =
    | { data: KeptSketch; isError: false }
    | { data: undefined; isError: boolean }

/** The drawing kept from the last visit (an empty one the first time,
 *  or where the browser can't keep it); none while it's read. Read from
 *  the browser's storage when the screen opens. */
export function useShotSketchQuery(
    _projectId: string,
    _shotId: string,
): SketchQuery {
    const [query, setQuery] = useState<SketchQuery>(() =>
        canKeepDrawings()
            ? { data: undefined, isError: false }
            : { data: EMPTY, isError: false },
    )
    useEffect(() => {
        if (!canKeepDrawings()) return
        let open = true
        readKeptDrawing().then(
            (kept) => {
                if (open)
                    setQuery({
                        data: kept ? { ...EMPTY, ...kept } : EMPTY,
                        isError: false,
                    })
            },
            () => {
                if (open) setQuery({ data: undefined, isError: true })
            },
        )
        return () => {
            open = false
        }
    }, [])
    return query
}

/** Keeps the drawing; gives its new version. */
export async function saveShotSketch(
    _projectId: string,
    _shotId: string,
    sketch: unknown,
    version: number,
): Promise<number> {
    await keepDrawing({ version: version + 1, sketch })
    return version + 1
}

/** Nobody else draws here: never saved meanwhile. */
export function savedMeanwhileBy(_error: unknown): string | null {
    return null
}
