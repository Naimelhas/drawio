import { create } from 'zustand'
import {
    createJSONStorage,
    persist,
    type StateStorage,
} from 'zustand/middleware'

export const TOUCH_SETTINGS_KEY = 'drawio:touch:v1'

// Storage can be full or off. It's written as a pen touches the canvas, so
// failing there would lose the line.
export const deviceStorage: StateStorage = {
    getItem: (key) => {
        try {
            return localStorage.getItem(key)
        } catch {
            return null
        }
    },
    setItem: (key, value) => {
        try {
            localStorage.setItem(key, value)
        } catch {
            // Remembered until the page closes.
        }
    },
    removeItem: (key) => {
        try {
            localStorage.removeItem(key)
        } catch {
            // ignore
        }
    },
}

export type PenFeel = 'soft' | 'normal' | 'firm'

export const PEN_FEELS: readonly PenFeel[] = ['soft', 'normal', 'firm']

/** How hard a pen must press for a full line: pressure is raised to this
 *  power, so soft fills out sooner and firm needs more. */
export const PEN_FEEL_CURVE: Record<PenFeel, number> = {
    soft: 0.6,
    normal: 1,
    firm: 1.6,
}

interface TouchSettings {
    /** A pen was used in Draw on this device. */
    penSeen: boolean
    /** With a pen too, fingers draw. */
    drawWithFinger: boolean
    penFeel: PenFeel
    seePen: () => void
    setDrawWithFinger: (on: boolean) => void
    setPenFeel: (feel: PenFeel) => void
}

/** What Draw knows about this device's pen and fingers, kept in this
 *  browser: it's about the device, not about who is signed in. */
export const useTouchSettings = create<TouchSettings>()(
    persist(
        (set, get) => ({
            penSeen: false,
            drawWithFinger: false,
            penFeel: 'normal',
            seePen: () => {
                if (!get().penSeen) set({ penSeen: true })
            },
            setDrawWithFinger: (drawWithFinger) => set({ drawWithFinger }),
            setPenFeel: (penFeel) => set({ penFeel }),
        }),
        {
            name: TOUCH_SETTINGS_KEY,
            storage: createJSONStorage(() => deviceStorage),
            partialize: ({ penSeen, drawWithFinger, penFeel }) => ({
                penSeen,
                drawWithFinger,
                penFeel,
            }),
            // A feel kept by a later version this one doesn't know.
            merge: (kept, current) => {
                const k = (kept ?? {}) as Partial<TouchSettings>
                return {
                    ...current,
                    ...k,
                    penFeel: PEN_FEELS.includes(k.penFeel as PenFeel)
                        ? (k.penFeel as PenFeel)
                        : current.penFeel,
                }
            },
        },
    ),
)

/** Without a pen a finger draws; with one, only when asked to. */
export const fingerDraws = ({
    penSeen,
    drawWithFinger,
}: Pick<TouchSettings, 'penSeen' | 'drawWithFinger'>): boolean =>
    !penSeen || drawWithFinger
