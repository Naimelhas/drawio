import {
    createContext,
    use,
    useState,
    type MouseEvent,
    type PointerEvent,
} from 'react'
import { SidebarSimpleIcon } from '@phosphor-icons/react'
import { useTranslation } from 'react-i18next'

import { cn } from '@/shared/lib/utils'
import { PzazIconButton } from '@/shared/ui/pzaz-icon-button/pzaz-icon-button'

/** On the panel that slides: its slide, 300 ms eased out (it jumps with
 *  "reduce motion" on). */
export const PZAZ_SLIDE_OVER =
    'motion-safe:transition-[translate] motion-safe:duration-300 motion-safe:ease-out'

/** How far a slid panel moves back left under the mouse, so the right end
 *  of the panel under it shows (on request). */
const PEEK = 64

/** Marks the panel that slides, for its button to measure it. */
const PANEL = 'data-pzaz-slide-over'

export interface PzazSlideOverState {
    slid: boolean
    toggle: (event: MouseEvent<HTMLElement>) => void
    /** On the panel: where it's moved to, and as wide as the panel under it
     *  when that one is wider (nothing while not slid). */
    style: { translate?: string; minWidth?: string }
    /** On the panel (`data-pzaz-slide-over`), for the button to find it,
     *  and the mouse moving it back a little while slid. */
    panelProps: {
        [PANEL]: ''
        onPointerEnter: (event: PointerEvent<HTMLElement>) => void
        onPointerLeave: (event: PointerEvent<HTMLElement>) => void
    }
    /** The panel's `onPointerDownOutside`: slid, a press outside it leaves
     *  it slid and open; otherwise *then* (its own handler) runs. */
    onPointerDownOutside: <E extends { preventDefault: () => void }>(
        event: E,
        then?: (event: E) => void,
    ) => void
}

/**
 * A panel opened on the left of another can slide right, over it, covering
 * it completely (on request: its right end stayed in view), and back:
 * its button (`PzazSlideOverButton`) slides it back; presses outside it
 * while slid leave it be. *shown* is the panel open (false or null for none):
 * another one, or the same reopened, comes in on the left again. *under*
 * measures the panel it slides over; without one, the screen's right edge.
 *
 * Slid, the mouse over it moves it a little left (`PEEK`), so the panel
 * under it shows on the right (on request). It moves back over that one
 * only when the mouse leaves it on the left, or a press lands outside it
 * (the panel under it, say); leaving on the right, onto the panel under
 * it, keeps it there. Its button still slides it all the way back.
 */
export function usePzazSlideOver(
    shown: string | number | boolean | null | undefined,
    under?: () => { right: number; width?: number } | null | undefined,
): PzazSlideOverState {
    const [slide, setSlide] = useState<{
        shown: typeof shown
        by: number
        width: number
        /** Moved a little left, the mouse over it. */
        peek: boolean
        /** Moved back by a press outside: the mouse, now over it, moves
         *  it left again only once it's left it. */
        waitLeave: boolean
    } | null>(null)
    const slid = slide != null && shown != null && shown !== false
    const current = slid && slide.shown === shown ? slide : null
    if (slide && !current) setSlide(null)
    return {
        slid: current != null,
        toggle: (event) => {
            if (current) {
                setSlide(null)
                return
            }
            const panel = event.currentTarget
                .closest(`[${PANEL}]`)
                ?.getBoundingClientRect()
            const below = under?.()
            const right = below?.right ?? window.innerWidth - 8
            // As wide as the panel under it, when that one is wider, so
            // none of it shows. Placed from its right edge (`side="left"`),
            // it grows to the left: the slide is to its right edge (bug
            // fix: measured from its left, a narrower panel stopped short
            // by as much as it grew).
            const width = Math.max(panel?.width ?? 0, below?.width ?? 0)
            setSlide({
                shown,
                by: Math.max(0, right - (panel?.right ?? 0)),
                width,
                peek: false,
                waitLeave: false,
            })
        },
        style: current
            ? {
                  translate: `${current.peek ? Math.max(0, current.by - PEEK) : current.by}px 0`,
                  minWidth: `${current.width}px`,
              }
            : {},
        panelProps: {
            [PANEL]: '',
            onPointerEnter: (event) => {
                // A mouse only: a tap is a press, not a hover.
                if (
                    !current ||
                    current.peek ||
                    current.waitLeave ||
                    event.pointerType !== 'mouse'
                )
                    return
                setSlide({ ...current, peek: true })
            },
            onPointerLeave: (event) => {
                if (!current) return
                const left = event.currentTarget.getBoundingClientRect().left
                const offLeft = event.clientX <= left
                if (current.waitLeave || (current.peek && offLeft))
                    setSlide({
                        ...current,
                        peek: current.peek && !offLeft,
                        waitLeave: false,
                    })
            },
        },
        onPointerDownOutside: (event, then) => {
            // Slid, it stays put and open while working beside it (on
            // request): only its button slides it back. Moved a little
            // left, a press outside (the panel under it) moves it back over.
            if (current) {
                event.preventDefault()
                if (current.peek)
                    setSlide({ ...current, peek: false, waitLeave: true })
                return
            }
            then?.(event)
        },
    }
}

/** The slide of the panel it's in, for its button deeper inside. */
export const PzazSlideOver = createContext<PzazSlideOverState | null>(null)

/** The button beside a panel's X that slides it over the panel on its right
 *  and back; its bar on the side the panel goes to. Nothing outside a
 *  panel that slides (`PzazSlideOver`), unless given *slide*. */
export function PzazSlideOverButton({
    slide: own,
    className,
}: {
    slide?: PzazSlideOverState
    className?: string
}) {
    const { t } = useTranslation('common')
    const context = use(PzazSlideOver)
    const slide = own ?? context
    if (!slide) return null
    return (
        <PzazIconButton
            size="small"
            label={
                slide.slid
                    ? t('slideOver.back', 'Slide back to the left')
                    : t('slideOver.over', 'Slide over to the right')
            }
            aria-pressed={slide.slid}
            data-pzaz-slide-over-button=""
            // Slid, no lilac behind it: only on hover (on request); its
            // mirrored icon says it's slid.
            className={cn(
                'shrink-0 aria-pressed:bg-transparent aria-pressed:text-text aria-pressed:hover:bg-lilac aria-pressed:hover:text-purple',
                className,
            )}
            onClick={slide.toggle}
        >
            <SidebarSimpleIcon className={cn(!slide.slid && '-scale-x-100')} />
        </PzazIconButton>
    )
}
