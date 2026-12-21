import type * as React from 'react'

import { cn } from '@/shared/lib/utils'

export type PzazTileButtonProps = React.ComponentProps<'button'>

/**
 * A tile that is a button (e.g. the Clear tile first in the Start and end
 * frame's row of moves): no look of its own, the tile inside gives it its
 * shape. Disabled, it keeps that shape (never faded); show it with `subtle`
 * on the tile's icon.
 */
export function PzazTileButton({
    className,
    type = 'button',
    ...props
}: PzazTileButtonProps) {
    return (
        <button
            type={type}
            className={cn(
                'block cursor-pointer rounded-lg text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none',
                className,
            )}
            {...props}
        />
    )
}
