import { createContext, use, type ReactNode } from 'react'

import { cn } from '@/shared/lib/utils'

/** The options listed one under another, as a form (the Properties tab),
 *  rather than along a row. */
export const StackedOptions = createContext(false)

export const useStackedOptions = () => use(StackedOptions)

/** A named option: its name, then its control. Along a row, side by side;
 *  listed, the name above and the control the panel's whole width. */
export function OptionField({
    label,
    className,
    children,
}: {
    label: string
    className?: string
    children: ReactNode
}) {
    const stacked = useStackedOptions()
    return (
        <div
            className={cn(
                'flex gap-2',
                stacked ? 'flex-col' : 'items-center',
                className,
            )}
        >
            <span
                aria-hidden
                className={cn(
                    'whitespace-nowrap',
                    stacked && 'text-body text-text',
                )}
            >
                {label}
            </span>
            <div className="flex items-center gap-2">{children}</div>
        </div>
    )
}

/** A dropdown's trigger, listed: 35 px high in 14 px text, the panel's
 *  whole width; along a row, small and wide enough for its longest choice. */
export function useOptionSelect() {
    const stacked = useStackedOptions()
    return stacked
        ? ({ size: 'medium', className: 'min-w-0 flex-1' } as const)
        : ({ size: 'small', className: 'w-40' } as const)
}
