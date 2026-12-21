import * as React from 'react'
import { ScrollArea as ScrollAreaPrimitive } from 'radix-ui'

import { cn } from '@/shared/lib/utils'

import { SCROLL_THUMB_CLASS } from './scroll-thumb'

export type PzazScrollAreaProps = {
    children: React.ReactNode
    className?: string
    /**
     * Applied to the Radix Viewport (the actual scrolling element). Put a
     * `max-h-*` here to cap the scroll region — a `max-h` on the Root does
     * NOT constrain the Viewport, which is `h-full` and grows to its content.
     */
    viewportClassName?: string
    viewportRef?: React.Ref<HTMLDivElement>
    /**
     * Also render a horizontal scrollbar. Radix sets `overflow-x: hidden` on
     * the viewport unless a horizontal scrollbar exists, so wide content is
     * otherwise clipped and unreachable — opt in when the content can exceed
     * the viewport width (e.g. the script editor's fixed-width page).
     */
    horizontal?: boolean
    thumbWidthPx?: number
    /** Extra classes on the vertical bar (e.g. `py-8` to keep it clear of
     *  fades laid over the area's top and bottom). */
    scrollbarClassName?: string
    /** Never show a scrollbar; it still scrolls by wheel, touch and keys. */
    hideScrollbar?: boolean
    onScroll?: React.UIEventHandler<HTMLDivElement>
} & Omit<
    React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Root>,
    'children'
>

function PzazScrollArea({
    children,
    className,
    viewportClassName,
    viewportRef,
    horizontal = false,
    thumbWidthPx = 6,
    scrollbarClassName,
    hideScrollbar = false,
    onScroll,
    ...props
}: PzazScrollAreaProps) {
    return (
        <ScrollAreaPrimitive.Root
            // Its own stacking: the bar's z-30 only counts inside it.
            className={cn('relative isolate overflow-hidden', className)}
            // No bar, when asked for.
            data-scrollbars={hideScrollbar ? 'hidden' : undefined}
            {...props}
        >
            <ScrollAreaPrimitive.Viewport
                ref={viewportRef}
                // Radix wraps children in an inner div styled `display:table;
                // min-width:100%`, which shrink-to-fits to its content and lets
                // wide children (e.g. carousels) widen the whole scroll area.
                // Forcing that wrapper to `block` makes it fill 100% and clip.
                className={cn(
                    'h-full w-full [&>div]:!block',
                    viewportClassName,
                )}
                onScroll={onScroll}
            >
                {children}
            </ScrollAreaPrimitive.Viewport>
            <Scrollbar
                orientation="vertical"
                thumbWidthPx={thumbWidthPx}
                hidden={hideScrollbar}
                className={scrollbarClassName}
            />
            {horizontal && (
                <Scrollbar
                    orientation="horizontal"
                    thumbWidthPx={thumbWidthPx}
                    hidden={hideScrollbar}
                />
            )}
            <ScrollAreaPrimitive.Corner />
        </ScrollAreaPrimitive.Root>
    )
}

function Scrollbar({
    orientation,
    thumbWidthPx,
    hidden,
    className,
}: {
    orientation: 'vertical' | 'horizontal'
    thumbWidthPx: number
    hidden: boolean
    className?: string
}) {
    return (
        <ScrollAreaPrimitive.Scrollbar
            orientation={orientation}
            className={cn(
                // z-30: above sticky rows in the content (the Dialogue tab's
                // glued Narration, Speech & SFX, the Layers tab's Override
                // style bar), which would otherwise cover the bar; only
                // inside this scroll area (the Root is `isolate`).
                'z-30 flex touch-none select-none transition-colors duration-150 ease-out',
                orientation === 'vertical' ? 'py-0.5' : 'flex-col px-0.5',
                // Hidden rather than left out: Radix only lets the viewport
                // scroll while it has a scrollbar.
                hidden && 'hidden',
                // The onboarding demo tour's focus (`data-demo-focus` on the
                // page): no bar showing up behind its card on hover.
                'in-data-[demo-focus]:invisible',
                className,
            )}
            style={
                orientation === 'vertical'
                    ? { width: thumbWidthPx }
                    : { height: thumbWidthPx }
            }
        >
            <ScrollAreaPrimitive.Thumb className={SCROLL_THUMB_CLASS} />
        </ScrollAreaPrimitive.Scrollbar>
    )
}

export { PzazScrollArea }
