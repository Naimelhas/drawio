import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

import { deviceStorage } from './touchSettings'

export const SKETCH_GUIDES_KEY = 'drawio:guides:v1'

/** The drawing's guides, over it, never in the picture downloaded. */
export type SketchGuides = {
    thirds: boolean
    safe: boolean
    perspective: boolean
    /** The drawing seen flipped, to check it with fresh eyes. */
    mirror: boolean
    /** The image reference: its card beside the frame and its Reference
     *  tile in the panel; off, both are hidden until it's added back. */
    reference: boolean
}

export const SKETCH_GUIDE_NAMES = [
    'thirds',
    'safe',
    'perspective',
    'mirror',
    'reference',
] as const satisfies readonly (keyof SketchGuides)[]

const START: SketchGuides = {
    thirds: true,
    safe: true,
    perspective: false,
    mirror: false,
    reference: true,
}

/** The guides ticked, kept in this browser. */
export const useSketchGuides = create<{
    guides: SketchGuides
    toggle: (guide: keyof SketchGuides, on: boolean) => void
}>()(
    persist(
        (set) => ({
            guides: START,
            toggle: (guide, on) =>
                set(({ guides }) => ({ guides: { ...guides, [guide]: on } })),
        }),
        {
            name: SKETCH_GUIDES_KEY,
            storage: createJSONStorage(() => deviceStorage),
            partialize: ({ guides }) => ({ guides }),
            // Only the guides this version knows, each on or off.
            merge: (kept, current) => {
                const k = (kept as { guides?: Partial<SketchGuides> } | null)
                    ?.guides
                const guides = { ...current.guides }
                for (const name of SKETCH_GUIDE_NAMES)
                    if (typeof k?.[name] === 'boolean') guides[name] = k[name]
                return { ...current, guides }
            },
        },
    ),
)
