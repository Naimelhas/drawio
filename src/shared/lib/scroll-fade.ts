import './scroll-fade.css'

/** The fade alone: transparent at the very top and bottom, opaque 1rem in,
 *  only where rows are hidden (`scroll-fade.css`, on request: it washed
 *  out the first row at rest): the top once scrolled, the bottom while
 *  more is below. The mask only reads opacity, so it fades to whatever is
 *  behind and themes are unaffected. On the box that scrolls. */
export const SCROLL_FADE_MASK =
    'scroll-fade [mask-image:linear-gradient(to_bottom,transparent,var(--white)_var(--scroll-fade-top),var(--white)_calc(100%_-_var(--scroll-fade-bottom)),transparent)]'

/** A side panel's scrolling list: a small fade at its top and bottom, so
 *  what scrolls goes softly out of view (on request: it was cut off under
 *  the title). The padding keeps the first and last rows clear of it at
 *  rest; `-my-3` takes back the panel's gap, so the list sits where it
 *  did. */
export const SCROLL_FADE = `-my-3 py-4 ${SCROLL_FADE_MASK}`
