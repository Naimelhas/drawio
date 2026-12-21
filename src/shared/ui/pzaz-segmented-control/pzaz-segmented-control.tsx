import * as React from 'react'
import { useLayoutEffect, useRef, useState } from 'react'
import { ToggleGroup } from 'radix-ui'
import { cn } from '@/shared/lib/utils'
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/shared/ui/shadcn/tooltip'

export type PzazSegmentedControlOption = {
    value: string
    label: string
    icon: React.ReactNode
    /** After the label, such as the Alpha star. */
    badge?: React.ReactNode
    /** A hint when pointed at, for a short label (also its accessible
     *  name): "Above" with "Above the line". */
    hint?: string
}

export type PzazSegmentedControlProps = {
    value: string
    onValueChange: (value: string) => void
    options: PzazSegmentedControlOption[]
    className?: string
    /** Stretch across the container, the items sharing its width equally. */
    fullWidth?: boolean
    /** Every option shows its label, not only the chosen one. */
    showAllLabels?: boolean
    /** The option the pill slides over from when the control first
     *  shows, e.g. the one chosen in the toolbar this one replaces. */
    slideFrom?: string | null
    /** `small`: 12px labels, as the left menu's. */
    textSize?: 'default' | 'small'
    /** `false`: the chosen option's white pill has a light grey outline
     *  instead of a purple one. */
    outlined?: boolean
    /** Each option's icon above its label, every label showing: three or
     *  more named options fit a narrow panel. */
    stacked?: boolean
    /** `box`: less rounded corners, as the panel's buttons (on request);
     *  `pill` by default. */
    shape?: 'pill' | 'box'
    /** Shown but not pickable: the options in subtle text, the pill
     *  outlined in line. */
    disabled?: boolean
    'aria-label'?: string
}

/**
 * Pill-shaped single-choice switcher. The active option shows its icon and
 * label inside a pill (outlined unless `outlined` is off); the others show
 * only their icon, unless `showAllLabels` keeps every label (with any badge)
 * showing. `stacked` puts each icon above its label, every label showing.
 *
 * The pill is one shared indicator behind the items rather than a
 * style on the active item, so switching slides it across instead of jumping.
 * The labels expand/collapse with a CSS transition; the indicator tracks the
 * active item's box through a ResizeObserver and glides to it with a
 * transition of its own (all labels showing, nothing resizes, so the
 * transition is what makes it slide).
 */
export function PzazSegmentedControl({
    value,
    onValueChange,
    options,
    className,
    fullWidth = false,
    showAllLabels = false,
    slideFrom = null,
    textSize = 'default',
    outlined = true,
    stacked = false,
    shape = 'pill',
    disabled = false,
    'aria-label': ariaLabel,
}: PzazSegmentedControlProps) {
    // The pill and the options inside a little less rounded than the track.
    const innerRounding = shape === 'box' ? 'rounded-sm' : 'rounded-full'
    const rootRef = useRef<HTMLDivElement>(null)
    // Only the first placement starts from `slideFrom`; it's spent once
    // the slide is under way (not by an effect run that was undone).
    const slideFromRef = useRef(slideFrom)
    const [indicator, setIndicator] = useState<{
        left: number
        width: number
    } | null>(null)

    // Measuring layout is a DOM sync, hence the layout effect: it runs before
    // paint so the indicator never flashes in the old spot.
    useLayoutEffect(() => {
        const root = rootRef.current
        if (!root) return
        const boxOf = (item: HTMLElement | null) =>
            item ? { left: item.offsetLeft, width: item.offsetWidth } : null
        const measure = () =>
            setIndicator(
                boxOf(
                    root.querySelector<HTMLElement>(
                        '[data-segment][data-state="on"]',
                    ),
                ),
            )
        const from = slideFromRef.current
        const start =
            from && from !== value
                ? [
                      ...root.querySelectorAll<HTMLElement>('[data-segment]'),
                  ].find((item) => item.dataset.segment === from)
                : undefined
        // Every item is observed: a neighbour collapsing shifts the active
        // item's position without resizing it. Observing measures at once,
        // so a slide from `slideFrom` starts it only once under way.
        const observer =
            typeof ResizeObserver === 'undefined'
                ? null
                : new ResizeObserver(measure)
        const track = () => {
            slideFromRef.current = null
            measure()
            for (const item of root.querySelectorAll('[data-segment]')) {
                observer?.observe(item)
            }
        }
        // Painted once on the old option, then moved, so it slides over.
        let frame = 0
        if (start) {
            setIndicator(boxOf(start))
            frame = requestAnimationFrame(() => {
                frame = requestAnimationFrame(track)
            })
        } else {
            track()
        }
        return () => {
            cancelAnimationFrame(frame)
            observer?.disconnect()
        }
    }, [value, options.length])

    return (
        <ToggleGroup.Root
            ref={rootRef}
            type="single"
            value={value}
            // Radix reports '' when the active item is clicked again; treat
            // that as a re-pick of the current value instead of a deselect.
            onValueChange={(next) => onValueChange(next || value)}
            disabled={disabled}
            aria-label={ariaLabel}
            className={cn(
                'relative inline-flex items-center gap-1 p-1',
                shape === 'box' ? 'rounded-md' : 'rounded-full',
                fullWidth && 'flex w-full',
                className,
            )}
        >
            {indicator && (
                <span
                    aria-hidden
                    className={cn(
                        'pointer-events-none absolute top-1 bottom-1 bg-white transition-[left,width] duration-300 ease-out motion-reduce:transition-none',
                        innerRounding,
                        // No track behind it (on request), so a thin line keeps
                        // an unoutlined pill visible on white.
                        outlined && !disabled
                            ? 'border border-purple'
                            : 'border border-line',
                    )}
                    style={{ left: indicator.left, width: indicator.width }}
                />
            )}
            {options.map((option) => {
                const isActive = option.value === value
                const labelShown = isActive || showAllLabels || stacked
                const item = (
                    <ToggleGroup.Item
                        key={option.value}
                        data-segment={option.value}
                        value={option.value}
                        aria-label={option.hint ?? option.label}
                        title={option.hint ? undefined : option.label}
                        className={cn(
                            'relative inline-flex cursor-pointer items-center border border-transparent transition-[color,background-color,padding] duration-300 ease-out motion-reduce:transition-none [&_svg]:size-4.5 [&_svg]:shrink-0',
                            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                            innerRounding,
                            textSize === 'small' ? 'text-small' : 'text-body',
                            fullWidth && 'min-w-0 flex-1 justify-center',
                            stacked
                                ? 'flex-col gap-0.5 px-1 py-1.5'
                                : cn('h-8', labelShown ? 'px-3' : 'px-2'),
                            disabled
                                ? 'disabled:cursor-not-allowed disabled:text-subtle'
                                : isActive
                                  ? 'text-purple'
                                  : // A light purple wash under the pointer and
                                    // pressed. The others
                                    // are in dark text, so they don't look
                                    // turned off.
                                    'text-foreground hover:bg-purple/10 hover:text-purple active:bg-purple/15',
                        )}
                    >
                        {option.icon}
                        {/* Always rendered so it can grow/shrink smoothly;
                            hidden from assistive tech when collapsed (the
                            item's aria-label already names it). */}
                        <span
                            aria-hidden={!labelShown}
                            className={cn(
                                'overflow-hidden whitespace-nowrap transition-[max-width,opacity,margin] duration-300 ease-out motion-reduce:transition-none',
                                stacked
                                    ? 'max-w-full'
                                    : labelShown
                                      ? 'ml-1.5 max-w-40 opacity-100'
                                      : 'ml-0 max-w-0 opacity-0',
                            )}
                        >
                            {option.label}
                        </span>
                        {option.badge && labelShown ? (
                            <span className="ml-1 inline-flex shrink-0">
                                {option.badge}
                            </span>
                        ) : null}
                    </ToggleGroup.Item>
                )
                return option.hint ? (
                    <Tooltip key={option.value}>
                        <TooltipTrigger asChild>{item}</TooltipTrigger>
                        <TooltipContent>{option.hint}</TooltipContent>
                    </Tooltip>
                ) : (
                    item
                )
            })}
        </ToggleGroup.Root>
    )
}
