import { type ReactNode, useState } from 'react'
import { cn } from '@/shared/lib/utils'
import { PzazCardTab } from '../pzaz-card-tab/pzaz-card-tab'

// All one width so the thumb lines up. The thumb is the fill, so the tab
// itself stays clear (purple text on it); the text fades between dark and
// purple, and a hovered tab shows the thumb's shape, fainter, behind it.
// The look of Boards' Shot, Design and Camera.
export const tabTrackTabClass =
    'relative z-10 w-14 transition-colors duration-200 text-text hover:bg-transparent hover:text-purple before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-md before:transition-colors before:duration-200 hover:before:bg-paper data-[active=true]:hover:before:bg-transparent data-[active=true]:bg-transparent data-[active=true]:text-purple data-[active=true]:hover:bg-transparent data-[active=true]:hover:text-purple'

export type PzazTabTrackItem = {
    id: string
    label: string
    icon: ReactNode
    /** A count dot on the tab, with what it means for screen readers. */
    count?: number
    countLabel?: string
}

/**
 * A details panel's main tabs grouped in a white track, with one light
 * purple thumb that slides to the open one (as Boards' shot panel).
 */
export function PzazTabTrack({
    items,
    activeId,
    onChange,
    label,
    size = 'small',
    className,
    hideTooltips = false,
}: {
    items: PzazTabTrackItem[]
    /** Small: a side panel's top row. Medium: wider tabs with larger
     *  names and icons, for a track with a few long names. */
    size?: 'small' | 'medium'
    /** No tab of the track is open when it matches none. */
    activeId: string | null
    onChange: (id: string) => void
    /** The group's name for screen readers. */
    label: string
    className?: string
    /** No name popping up under the tabs, whose names already show. */
    hideTooltips?: boolean
}) {
    // The thumb only slides between the track's tabs: coming back from
    // elsewhere shows it straight on the one picked.
    const activeIndex = items.findIndex((item) => item.id === activeId)
    const [prevIndex, setPrevIndex] = useState(activeIndex)
    const [slides, setSlides] = useState(false)
    if (activeIndex !== prevIndex) {
        setPrevIndex(activeIndex)
        setSlides(prevIndex >= 0 && activeIndex >= 0)
    }
    const thumbIndex = Math.max(activeIndex, 0)

    return (
        <div
            role="group"
            aria-label={label}
            className={cn(
                'relative mr-1 grid auto-cols-fr grid-flow-col rounded-lg border border-text-muted bg-white p-0.75',
                className,
            )}
        >
            <span
                aria-hidden
                data-testid="tab-track-thumb"
                className={cn(
                    'pointer-events-none absolute inset-y-0.75 left-0.75 will-change-transform',
                    slides
                        ? 'transition-transform duration-700 ease-in-out motion-reduce:transition-none'
                        : 'transition-none',
                    activeIndex < 0 && 'opacity-0',
                )}
                style={{
                    width: `calc((100% - 6px) / ${items.length})`,
                    transform: `translateX(${thumbIndex * 100}%)`,
                }}
            >
                <span className="absolute inset-0 rounded-md bg-lilac" />
            </span>
            {items.map((item) => (
                <PzazCardTab
                    key={item.id}
                    icon={item.icon}
                    label={item.label}
                    size={size}
                    count={item.count}
                    countLabel={item.countLabel}
                    hideTooltip={hideTooltips}
                    isActive={activeId === item.id}
                    onClick={() => onChange(item.id)}
                    className={cn(
                        tabTrackTabClass,
                        size === 'medium' && 'w-28 px-2 py-2 [&_svg]:size-5',
                        // The picked tab turns purple as the thumb gets there.
                        slides && 'data-[active=true]:delay-500',
                    )}
                />
            ))}
        </div>
    )
}
