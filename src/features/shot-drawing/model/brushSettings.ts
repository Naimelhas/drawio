import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

import {
    BRUSH_SIZES,
    BRUSHES,
    PRESSURE_BY_DEFAULT,
    type BrushId,
    type SteadyLevel,
} from '../engine/brushes'
import { deviceStorage } from './touchSettings'

export const BRUSH_SETTINGS_KEY = 'drawio:brushes:v1'

/** Each brush's size dots, in the frame's units: its own scale, from fine
 *  to broad, with its starting size among them. */
export const BRUSH_SIZE_STEPS: Record<BrushId, readonly number[]> = {
    fineliner: [1, 2, 3, 4, 6, 8, 12],
    'fountain-pen': [3, 5, 7, 10, 14, 18, 24],
    'graphite-pencil': [2, 3, 4, 6, 8, 12, 16],
    'sketch-pencil': [2, 3, 5, 7, 10, 14, 20],
    'felt-tip-marker': [6, 10, 16, 22, 30, 40, 52],
    'round-paintbrush': [4, 8, 14, 20, 28, 38, 50],
    'bevel-eraser': [8, 14, 20, 28, 40, 56, 80],
}

/** Broader sizes the bar's slider goes on to after a brush's dots, so
 *  every brush reaches at least 50 px (on request). */
const BROAD_SIZES = [16, 20, 24, 30, 36, 42, 50] as const

/** Where brushes started before black, kept in some browsers. */
const OLD_DEFAULT_COLOUR = 'var(--ink)'

/** A brush's dots, then the broader sizes past its last dot. */
const withBroadSizes = (brush: BrushId): readonly number[] => {
    const steps = BRUSH_SIZE_STEPS[brush]
    return [...steps, ...BROAD_SIZES.filter((size) => size > steps.at(-1)!)]
}

/** The bar's size slider, per brush: its dots, then the broader sizes past
 *  its last dot. The settings keep their seven dots. */
export const BRUSH_SLIDER_STEPS: Record<BrushId, readonly number[]> = {
    fineliner: withBroadSizes('fineliner'),
    'fountain-pen': withBroadSizes('fountain-pen'),
    'graphite-pencil': withBroadSizes('graphite-pencil'),
    'sketch-pencil': withBroadSizes('sketch-pencil'),
    'felt-tip-marker': withBroadSizes('felt-tip-marker'),
    'round-paintbrush': withBroadSizes('round-paintbrush'),
    'bevel-eraser': withBroadSizes('bevel-eraser'),
}

/** The colours in a row, the app's own so they follow its theme: black
 *  (where every brush starts), grey, then the drawing colours. A colour of
 *  your own is a CSS colour. */
export const BRUSH_SWATCHES = [
    'var(--drawing-black)',
    'var(--text-muted)',
    'var(--drawing-purple)',
    'var(--drawing-pink)',
    'var(--drawing-red)',
    'var(--drawing-blue)',
    'var(--drawing-green)',
] as const

export type BrushSettings = {
    size: number
    colour: string
    /** 10 to 100, in percent. */
    opacity: number
    steady: SteadyLevel
    /** Thicker when pressed harder. */
    pressure: boolean
}

export const defaultBrushSettings = (brush: BrushId): BrushSettings => ({
    size: BRUSH_SIZES[brush],
    colour: BRUSH_SWATCHES[0],
    opacity: 100,
    steady: 0,
    pressure: PRESSURE_BY_DEFAULT[brush],
})

/** A brush's settings: what was kept on this device where it still makes
 *  sense (a later version's or a broken value is the brush's own). */
export function brushSettingsOf(
    brush: BrushId,
    kept: Partial<BrushSettings> | undefined,
): BrushSettings {
    const own = defaultBrushSettings(brush)
    if (!kept) return own
    return {
        size: BRUSH_SLIDER_STEPS[brush].includes(kept.size as number)
            ? (kept.size as number)
            : own.size,
        // Ink was where brushes started before black; kept, it's black now.
        colour:
            typeof kept.colour === 'string' &&
            kept.colour &&
            kept.colour !== OLD_DEFAULT_COLOUR
                ? kept.colour
                : own.colour,
        opacity:
            typeof kept.opacity === 'number' &&
            kept.opacity >= 10 &&
            kept.opacity <= 100
                ? kept.opacity
                : own.opacity,
        steady: [0, 1, 2, 3].includes(kept.steady as number)
            ? (kept.steady as SteadyLevel)
            : own.steady,
        pressure:
            typeof kept.pressure === 'boolean' ? kept.pressure : own.pressure,
    }
}

type KeptBrushSettings = {
    brushes: Partial<Record<BrushId, Partial<BrushSettings>>>
    change: (brush: BrushId, change: Partial<BrushSettings>) => void
}

/** Each brush's settings, kept in this browser: they're about how someone
 *  likes to draw on this device, not about the shot. */
export const useKeptBrushSettings = create<KeptBrushSettings>()(
    persist(
        (set) => ({
            brushes: {},
            change: (brush, change) =>
                set(({ brushes }) => ({
                    brushes: {
                        ...brushes,
                        [brush]: { ...brushes[brush], ...change },
                    },
                })),
        }),
        {
            name: BRUSH_SETTINGS_KEY,
            storage: createJSONStorage(() => deviceStorage),
            partialize: ({ brushes }) => ({ brushes }),
            // Only the brushes this version knows.
            merge: (kept, current) => {
                const k = (kept as Partial<KeptBrushSettings> | null)?.brushes
                const brushes: KeptBrushSettings['brushes'] = {}
                for (const brush of BRUSHES)
                    if (k?.[brush] && typeof k[brush] === 'object')
                        brushes[brush] = k[brush]
                return { ...current, brushes }
            },
        },
    ),
)

/** The settings of `brush`, and a way to change them. */
export function useBrushSettings(brush: BrushId) {
    const kept = useKeptBrushSettings((state) => state.brushes[brush])
    const change = useKeptBrushSettings((state) => state.change)
    return {
        settings: brushSettingsOf(brush, kept),
        change: (next: Partial<BrushSettings>) => change(brush, next),
    }
}
