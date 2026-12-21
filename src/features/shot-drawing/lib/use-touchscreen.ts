import { useSyncExternalStore } from 'react'

// A screen fingers or a pen can touch, even with a mouse or keys too.
const TOUCH_QUERY = '(any-pointer: coarse)'
// A tablet, or a window too narrow for the lists beside the drawing.
const FOLDED_QUERY = '(max-width: 1023px), (pointer: coarse)'
// A phone, held upright or sideways: a narrow window, or a touchscreen
// too short for the bars above and below the drawing.
const PHONE_QUERY =
    '(max-width: 767px), (pointer: coarse) and (max-height: 500px)'

const hasMatchMedia = () =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'

/** Whether the screen matches `query`, kept up to date. Without matchMedia,
 *  it doesn't. */
function mediaQuery(query: string) {
    return {
        subscribe: (cb: () => void) => {
            if (!hasMatchMedia()) return () => {}
            const mql = window.matchMedia(query)
            mql.addEventListener('change', cb)
            return () => mql.removeEventListener('change', cb)
        },
        matches: () => hasMatchMedia() && window.matchMedia(query).matches,
    }
}

const touchscreen = mediaQuery(TOUCH_QUERY)
const folded = mediaQuery(FOLDED_QUERY)
const phone = mediaQuery(PHONE_QUERY)

/** The screen can be touched: what needs a key gets a button, the tips
 *  speak of fingers and pens, and buttons are big enough for a fingertip. */
export const useTouchscreen = () =>
    useSyncExternalStore(
        touchscreen.subscribe,
        touchscreen.matches,
        () => false,
    )

/** Shots, and Layers, fold away and open over the drawing. */
export const useFoldedPanels = () =>
    useSyncExternalStore(folded.subscribe, folded.matches, () => false)

/** The drawing fills the screen, the main tools are along the bottom and the
 *  rest slides up when it's wanted. */
export const usePhoneLayout = () =>
    useSyncExternalStore(phone.subscribe, phone.matches, () => false)

/** An icon button's size: 40px, for a fingertip, on a touchscreen. */
export function useIconButtonSize(
    size: 'small' | 'medium' = 'medium',
): 'small' | 'medium' | 'large' {
    return useTouchscreen() ? 'large' : size
}

/** A button's size: a step larger on a touchscreen. */
export function useButtonSize(
    size: 'small' | 'medium',
): 'small' | 'medium' | 'large' {
    const touch = useTouchscreen()
    if (!touch) return size
    return size === 'small' ? 'medium' : 'large'
}
