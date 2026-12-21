import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'

import { cn } from '@/shared/lib/utils'
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/shared/ui/shadcn/tooltip'

const pzazIconButtonVariants = cva(
    'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0',
    {
        variants: {
            tone: {
                /** Light surfaces (toolbars, panels). */
                default:
                    'text-text hover:bg-lilac hover:text-purple aria-pressed:bg-lilac aria-pressed:text-purple',
                /** Deep-purple surfaces (presentation player). */
                onDark: 'text-on-dark hover:bg-on-dark/10 aria-pressed:bg-on-dark/15',
                /** Destructive actions. */
                danger: 'text-text hover:bg-paper hover:text-error',
            },
            size: {
                small: 'size-7 [&_svg]:size-4',
                medium: 'size-8 [&_svg]:size-[18px]',
                large: 'size-10 [&_svg]:size-5',
            },
        },
        defaultVariants: { tone: 'default', size: 'medium' },
    },
)

export type PzazIconButtonProps = Omit<
    React.ComponentProps<'button'>,
    'aria-pressed'
> &
    VariantProps<typeof pzazIconButtonVariants> & {
        /** Accessible name; also shown as the tooltip. */
        label: string
        /** Toggle state (renders `aria-pressed`). */
        pressed?: boolean
        asChild?: boolean
        /** Show the label as a tooltip on hover or keyboard focus, never
         *  on focus put there by a click or a panel opening (default true). */
        tooltip?: boolean
    }

/** Square icon-only button with a tooltip, for compact toolbars. */
function PzazIconButton({
    label,
    pressed,
    asChild = false,
    tooltip = true,
    tone,
    size,
    className,
    type = 'button',
    ...props
}: PzazIconButtonProps) {
    const Comp = asChild ? Slot.Root : 'button'
    const button = (
        <Comp
            data-slot="icon-button"
            aria-label={label}
            aria-pressed={pressed}
            type={asChild ? undefined : type}
            className={cn(pzazIconButtonVariants({ tone, size }), className)}
            {...props}
        />
    )
    if (!tooltip) return button
    return (
        <Tooltip>
            {/* Shown when pointed at or reached with the keyboard, not when
                a panel opening puts the focus on it (its X, on request):
                stopping the trigger's own focus handler. */}
            <TooltipTrigger
                asChild
                onFocus={(event) => {
                    if (!event.currentTarget.matches(':focus-visible'))
                        event.preventDefault()
                }}
            >
                {button}
            </TooltipTrigger>
            <TooltipContent side="bottom" className="text-white">
                {label}
            </TooltipContent>
        </Tooltip>
    )
}

export { PzazIconButton, pzazIconButtonVariants }
