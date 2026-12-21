import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'

import { cn } from '@/shared/lib/utils'

/**
 * Pzaz DS tag — default fill matches Figma “Property 10” (`bg-line`).
 * Optional `backgroundColor` sets inline `background-color` (any CSS color).
 * Large: 20px row `1031:2715`. Small: 16px row `784:2924`.
 */
const pzazTagVariants = cva(
    'inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-sm border border-transparent bg-line font-sans font-normal whitespace-nowrap text-text transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple/35 focus-visible:ring-offset-1 [&>svg]:pointer-events-none [&>svg]:shrink-0',
    {
        variants: {
            size: {
                small: 'h-4 min-h-4 px-[5px] text-small [&>svg]:size-3',
                large: 'h-5 min-h-5 px-[6px] py-[2px] text-small [&>svg]:size-3.5',
            },
            look: {
                default: '',
                /** A comment's label: a light purple pill. */
                label: 'rounded-full bg-lilac px-2',
            },
        },
        defaultVariants: {
            size: 'small',
            look: 'default',
        },
    },
)

type PzazTagProps = React.ComponentProps<'span'> &
    VariantProps<typeof pzazTagVariants> & {
        asChild?: boolean
        /** Custom fill; overrides the default surface background (CSS `background-color`). */
        backgroundColor?: React.CSSProperties['backgroundColor']
    }

function PzazTag({
    className,
    size = 'small',
    look = 'default',
    asChild = false,
    backgroundColor,
    style,
    ...props
}: PzazTagProps) {
    const Comp = asChild ? Slot.Root : 'span'

    const mergedStyle =
        backgroundColor != null && backgroundColor !== ''
            ? { ...style, backgroundColor }
            : style

    return (
        <Comp
            data-slot="pzaz-tag"
            className={cn(pzazTagVariants({ size, look }), className)}
            style={mergedStyle}
            {...props}
        />
    )
}

export { PzazTag, pzazTagVariants }
export type { PzazTagProps }
