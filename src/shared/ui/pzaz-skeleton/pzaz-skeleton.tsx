import type { ComponentProps } from 'react'

import { cn } from '@/shared/lib/utils'

/**
 * Brand-purple loading placeholder: a soft purple block with a lighter
 * shimmer sweeping across it (a gentle pulse instead with reduced motion).
 * Colours come from the theme's `--primary-light-*` variables, so admin
 * themes restyle it. Size and shape come from `className`.
 */
export function PzazSkeleton({
    className,
    style,
    ...props
}: ComponentProps<'div'>) {
    return (
        <div
            aria-hidden
            data-slot="skeleton"
            className={cn(
                'animate-skeleton rounded-md bg-lilac motion-reduce:animate-pulse',
                className,
            )}
            style={{
                backgroundImage:
                    'linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--purple-soft) 35%, transparent) 50%, transparent 100%)',
                backgroundSize: '200% 100%',
                ...style,
            }}
            {...props}
        />
    )
}
