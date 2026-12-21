import * as React from 'react'
import { Checkbox as CheckboxPrimitive } from 'radix-ui'

import { cn } from '@/shared/lib/utils'
import { CheckIcon, MinusIcon } from '@phosphor-icons/react'

import {
    pzazCheckboxVariants,
    type PzazCheckboxSize,
} from './pzaz-checkbox-variants'

function PzazCheckbox({
    className,
    size = 'large',
    ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root> & {
    size?: PzazCheckboxSize
}) {
    return (
        <CheckboxPrimitive.Root
            data-slot="checkbox"
            data-size={size}
            className={cn(pzazCheckboxVariants.root(size), className)}
            {...props}
        >
            <CheckboxPrimitive.Indicator
                data-slot="checkbox-indicator"
                className={pzazCheckboxVariants.indicator(size)}
            >
                <CheckIcon
                    aria-hidden
                    className="shrink-0 [[data-state=indeterminate]_&]:hidden"
                />
                <MinusIcon
                    aria-hidden
                    className="hidden shrink-0 [[data-state=indeterminate]_&]:block"
                />
            </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
    )
}

export { PzazCheckbox }
export type { PzazCheckboxSize }
