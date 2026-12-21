import { cva, type VariantProps } from 'class-variance-authority'
import { type ComponentProps, type ReactNode } from 'react'

import { Button } from '../shadcn/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '../shadcn/tooltip'
import { cn } from '@/shared/lib/utils'

const cardTabVariants = cva(
    'h-auto flex-col cursor-pointer bg-transparent text-text hover:bg-lilac hover:text-purple data-[active=true]:bg-paper data-[active=true]:text-purple data-[active=true]:hover:bg-lilac data-[active=true]:hover:text-purple disabled:opacity-100 disabled:text-subtle focus-visible:ring-offset-0',
    {
        variants: {
            size: {
                large: 'gap-2 p-1.25 rounded-md text-button-lg [&_svg]:size-6',
                medium: 'gap-1.25 p-1.25 rounded-sm text-button [&_svg]:size-4',
                // Tight, as a side panel's top row (`DetailsHeader`) holds up
                // to ten with their names.
                small: 'gap-1.25 px-1 py-1.25 rounded-sm text-micro-locked font-medium [&_svg]:size-3',
            },
            hideLabel: {
                true: '',
                false: '',
            },
        },
        compoundVariants: [
            { size: 'large', hideLabel: true, class: 'size-12' },
            { size: 'medium', hideLabel: true, class: 'size-8' },
            // In px, so the top bars' icons keep their size and place where
            // the page's base font shrinks (narrower windows).
            {
                size: 'small',
                hideLabel: true,
                class: 'size-[32px] [&_svg]:size-[14px]',
            },
            // Every side panel's top buttons look as Board's shot panel's
            // Create and Options (on request): 22px icons, small text, as wide
            // as a track's tabs (`tabTrackTabClass`), light purple when open.
            {
                size: 'small',
                hideLabel: false,
                class: 'min-w-14 gap-1 rounded-lg text-small [&_svg]:size-5.5 data-[active=true]:bg-lilac',
            },
        ],
        defaultVariants: {
            size: 'medium',
            hideLabel: false,
        },
    },
)

export type PzazCardTabSize = NonNullable<
    VariantProps<typeof cardTabVariants>['size']
>

export type PzazCardTabProps = {
    /** SVG icon rendered above the label. */
    icon: ReactNode
    /** Text label rendered below the icon (and in the tooltip). */
    label: string
    /** Tooltip content instead of the label. */
    tooltip?: ReactNode
    /** No tooltip, for a tab whose label is already shown in full. */
    hideTooltip?: boolean
    className?: string
    /** Hide the text label and switch to a compact square. */
    hideLabel?: boolean
    /** Mark the tab as the currently active/selected action. */
    isActive?: boolean
    /** Visual size variant. */
    size?: PzazCardTabSize
    /** A small count on the icon's corner (e.g. how many sounds); hidden
     *  when 0 or left out. Also read out with the label. */
    count?: number
    /** Spoken/tooltip text for `count`, e.g. "2 sounds". */
    countLabel?: string
    /** Classes for the count's dot (default purple). */
    countClassName?: string
} & Omit<
    ComponentProps<typeof Button>,
    'children' | 'variant' | 'size' | 'asChild'
>

export function PzazCardTab({
    icon,
    label,
    tooltip,
    hideTooltip = false,
    className,
    hideLabel = false,
    isActive = false,
    size = 'medium',
    count,
    countLabel,
    countClassName,
    ...props
}: PzazCardTabProps) {
    const showCount = Boolean(count && count > 0)
    const fullLabel =
        showCount && countLabel ? `${label} (${countLabel})` : label
    const button = (
        <Button
            type="button"
            variant="ghost"
            aria-label={fullLabel}
            aria-pressed={isActive}
            data-active={isActive || undefined}
            className={cn(cardTabVariants({ size, hideLabel }), className)}
            {...props}
        >
            <span className="relative inline-flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0">
                {icon}
                {showCount && (
                    <span
                        aria-hidden
                        data-slot="card-tab-count"
                        className={cn(
                            'absolute -top-1.5 -right-2 flex h-3 min-w-3 items-center justify-center rounded-full bg-purple px-0.5 font-sans text-[8px] leading-none text-primary-foreground',
                            countClassName,
                        )}
                    >
                        {count! > 9 ? '9+' : count}
                    </span>
                )}
            </span>
            {!hideLabel && (
                <span className="whitespace-nowrap leading-none">{label}</span>
            )}
        </Button>
    )
    if (hideTooltip) return button
    return (
        <Tooltip>
            <TooltipTrigger asChild>{button}</TooltipTrigger>
            <TooltipContent className="text-white" side="bottom">
                {tooltip ?? fullLabel}
            </TooltipContent>
        </Tooltip>
    )
}

export { cardTabVariants }
