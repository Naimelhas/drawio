import * as React from 'react'
import { Switch as SwitchPrimitive } from 'radix-ui'

import { cn } from '@/shared/lib/utils'

import { pzazSwitchVariants, type PzazSwitchSize } from './pzaz-switch-variants'

export type PzazSwitchProps = React.ComponentProps<
    typeof SwitchPrimitive.Root
> & {
    size?: PzazSwitchSize
    /**
     * Left gutter of the track (under the thumb); emphasized when the switch is on
     * (`data-state=checked` on the root). Pass `aria-label` / `aria-labelledby` when
     * this is decorative only.
     */
    onSlot?: React.ReactNode
    /**
     * Right gutter of the track (under the thumb); emphasized when the switch is off
     * (`data-state=unchecked` on the root).
     */
    offSlot?: React.ReactNode
    /** Optional content centered inside the thumb (e.g. icon). */
    thumbContent?: React.ReactNode
}

/**
 * Pzaz Design System switch — specs from Figma (`mI9QUrPlj90OtD1s6xmHRu`):
 * large `792:13275`, small `767:2532`.
 *
 * Track labels follow Radix `data-state` on the root (`group`), so controlled,
 * uncontrolled, and `defaultChecked` all stay in sync.
 */
const PzazSwitch = React.forwardRef<
    React.ElementRef<typeof SwitchPrimitive.Root>,
    PzazSwitchProps
>(
    (
        { className, size = 'large', onSlot, offSlot, thumbContent, ...props },
        ref,
    ) => {
        const showSlotTrack = onSlot != null || offSlot != null

        return (
            <SwitchPrimitive.Root
                ref={ref}
                data-slot="switch"
                data-size={size}
                className={cn(
                    pzazSwitchVariants.root(size, {
                        slotTrack: showSlotTrack,
                    }),
                    showSlotTrack &&
                        'group disabled:[&_[data-slot=switch-slot-rack]]:opacity-50',
                    className,
                )}
                {...props}
            >
                {showSlotTrack ? (
                    <span
                        data-slot="switch-slot-rack"
                        className={cn(
                            'pointer-events-none absolute inset-0 z-0 flex items-stretch rounded-full',
                            'text-small-strong leading-none',
                            size === 'large' ? 'px-[2px]' : 'px-px',
                            'text-muted-foreground',
                        )}
                    >
                        <span
                            data-slot="switch-on-slot"
                            className={cn(
                                'flex min-h-0 min-w-0 flex-1 items-center justify-center text-center transition-[opacity,color] duration-200',
                                'opacity-40 group-data-[state=checked]:text-foreground group-data-[state=checked]:opacity-100',
                            )}
                        >
                            {onSlot}
                        </span>
                        <span
                            data-slot="switch-off-slot"
                            className={cn(
                                'flex min-h-0 min-w-0 flex-1 items-center justify-center text-center transition-[opacity,color] duration-200',
                                'opacity-40 group-data-[state=unchecked]:text-foreground group-data-[state=unchecked]:opacity-100',
                            )}
                        >
                            {offSlot}
                        </span>
                    </span>
                ) : null}
                <SwitchPrimitive.Thumb
                    data-slot="switch-thumb"
                    className={cn(
                        pzazSwitchVariants.thumb(size, {
                            slotTrack: showSlotTrack,
                        }),
                        thumbContent != null &&
                            'flex items-center justify-center text-small leading-none',
                    )}
                >
                    {thumbContent}
                </SwitchPrimitive.Thumb>
            </SwitchPrimitive.Root>
        )
    },
)

PzazSwitch.displayName = 'PzazSwitch'

export { PzazSwitch }
