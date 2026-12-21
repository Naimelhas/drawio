import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

// No matchMedia counts as reduced motion, like closingChatsStore: nothing
// waits on an animation that can't be known to run.
const hasMatchMedia = () =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'

const subscribe = (callback: () => void) => {
    if (!hasMatchMedia()) return () => {}
    const query = window.matchMedia(QUERY)
    query.addEventListener('change', callback)
    return () => query.removeEventListener('change', callback)
}

/** The person asked their device for less motion. */
export const usePrefersReducedMotion = () =>
    useSyncExternalStore(
        subscribe,
        () => !hasMatchMedia() || window.matchMedia(QUERY).matches,
        () => true,
    )
