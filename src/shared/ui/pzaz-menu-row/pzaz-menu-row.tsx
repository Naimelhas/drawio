import type { ComponentProps, ReactNode } from 'react'

import { cn } from '@/shared/lib/utils'

type PzazMenuRowProps = Omit<ComponentProps<'button'>, 'children'> & {
    icon: ReactNode
    label: string
    /** The current page: filled primary row with `aria-current="page"`. */
    active?: boolean
    /** Right-aligned extra (counter, dot). */
    trailing?: ReactNode
}

/**
 * A full-width menu row (icon + full label), as in the phone menu. Disabled
 * rows stay listed, muted.
 */
export const PzazMenuRow = ({
    icon,
    label,
    active = false,
    trailing,
    className,
    type = 'button',
    ...props
}: PzazMenuRowProps) => (
    <button
        type={type}
        aria-current={active ? 'page' : undefined}
        data-active={active || undefined}
        className={cn(
            'flex h-12 w-full shrink-0 cursor-pointer items-center gap-3 rounded-md border-none px-3 text-body-lg outline-none focus-visible:ring-2 focus-visible:ring-ring',
            active
                ? 'bg-purple font-bold text-white'
                : 'bg-transparent text-text hover:bg-lilac hover:text-purple',
            'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-text',
            className,
        )}
        {...props}
    >
        <span className="flex size-6 shrink-0 items-center justify-center [&_svg]:size-5">
            {icon}
        </span>
        <span className="min-w-0 flex-1 truncate text-left">{label}</span>
        {trailing}
    </button>
)
