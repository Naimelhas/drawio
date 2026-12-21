import * as React from 'react'
import { Select as SelectPrimitive } from 'radix-ui'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/shared/lib/utils'
import { CaretDownIcon, CaretUpIcon, CheckIcon } from '@phosphor-icons/react'

function PzazSelect({
    ...props
}: React.ComponentProps<typeof SelectPrimitive.Root>) {
    return <SelectPrimitive.Root data-slot="select" {...props} />
}

function SelectGroup({
    className,
    ...props
}: React.ComponentProps<typeof SelectPrimitive.Group>) {
    return (
        <SelectPrimitive.Group
            data-slot="select-group"
            className={cn('scroll-my-1', className)}
            {...props}
        />
    )
}

function SelectValue({
    ...props
}: React.ComponentProps<typeof SelectPrimitive.Value>) {
    return <SelectPrimitive.Value data-slot="select-value" {...props} />
}

const pzazSelectTriggerVariants = cva(
    [
        'group flex w-full items-center justify-between gap-[5px] border-[0.5px] border-purple-soft',
        'bg-white font-sans text-text outline-none transition-[color,box-shadow,border-color]',
        'select-none hover:border hover:border-purple',
        'focus-visible:border focus-visible:border-purple focus-visible:ring-0',
        'disabled:pointer-events-none disabled:border-transparent disabled:bg-paper disabled:text-subtle',
        'aria-invalid:border aria-invalid:!border-error-bright aria-invalid:ring-0',
        'data-placeholder:text-subtle',
        // Single-line selected label: do not combine line-clamp with flex on the same node (breaks truncation).
        // `truncate` hides overflow, so the label needs a line box taller than
        // the trigger's `leading-none`, or the tails of g/y/p are clipped.
        '[&_[data-slot=select-value]]:min-w-0 [&_[data-slot=select-value]]:flex-1 [&_[data-slot=select-value]]:truncate [&_[data-slot=select-value]]:text-left [&_[data-slot=select-value]]:leading-tight',
        '[&_svg]:pointer-events-none [&_svg]:shrink-0',
    ].join(' '),
    {
        variants: {
            // `quiet`: no box until hovered, muted text; for a picker inside
            // a list row, where a full box on every row is too heavy.
            variant: {
                default: '',
                quiet: 'border-transparent bg-transparent text-text-muted hover:border-line',
            },
            size: {
                small: "min-h-6 rounded-sm px-1.5 py-1 text-small leading-none [&_svg:not([class*='size-'])]:size-2.5",
                medium: "min-h-[35px] rounded-sm px-2 py-[9px] text-body leading-none [&_svg:not([class*='size-'])]:size-3.5",
                large: "min-h-[45px] rounded-sm px-2.5 py-[9px] text-body-lg leading-none [&_svg:not([class*='size-'])]:size-4.5",
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'medium',
        },
    },
)

export type PzazSelectTriggerSize = NonNullable<
    VariantProps<typeof pzazSelectTriggerVariants>['size']
>

export type PzazSelectTriggerProps = React.ComponentProps<
    typeof SelectPrimitive.Trigger
> &
    VariantProps<typeof pzazSelectTriggerVariants> & {
        innerPrefix?: React.ReactNode
    }

function SelectTrigger({
    className,
    variant,
    size = 'medium',
    children,
    innerPrefix,
    ...props
}: PzazSelectTriggerProps) {
    const resolvedSize: PzazSelectTriggerSize = size ?? 'medium'

    return (
        <SelectPrimitive.Trigger
            data-slot="select-trigger"
            data-size={resolvedSize}
            className={cn(
                pzazSelectTriggerVariants({ variant, size: resolvedSize }),
                className,
            )}
            {...props}
        >
            <div className="flex min-w-0 flex-1 items-center gap-[5px]">
                {innerPrefix && <span>{innerPrefix}</span>}

                {children}
            </div>
            <SelectPrimitive.Icon asChild>
                <CaretDownIcon
                    className="text-purple group-disabled:text-subtle"
                    weight="bold"
                />
            </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
    )
}

const selectContentSurfaceClass =
    'z-50 max-h-(--radix-select-content-available-height) overflow-x-hidden overflow-y-auto rounded-sm border-[0.5px] border-purple-soft bg-white p-1 font-sans text-text shadow-md'

function SelectContent({
    className,
    children,
    // Popper is default so `--radix-select-trigger-width` is set and the panel can match the trigger.
    // With `item-aligned`, Radix does not expose that variable; width follows item content (native-style menu).
    position = 'popper',
    align = 'center',
    ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
    return (
        <SelectPrimitive.Portal>
            <SelectPrimitive.Content
                data-slot="select-content"
                data-align-trigger={position === 'item-aligned'}
                className={cn(
                    selectContentSurfaceClass,
                    'relative origin-(--radix-select-content-transform-origin) ring-0 duration-100',
                    position === 'popper' &&
                        'w-(--radix-select-trigger-width) min-w-(--radix-select-trigger-width)',
                    position === 'item-aligned' && 'min-w-36',
                    'data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
                    position === 'popper' &&
                        'data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1',
                    className,
                )}
                position={position}
                align={align}
                {...props}
            >
                <SelectScrollUpButton />
                <SelectPrimitive.Viewport
                    data-position={position}
                    className={cn(
                        'data-[position=popper]:h-(--radix-select-trigger-height) data-[position=popper]:w-full data-[position=popper]:min-w-(--radix-select-trigger-width)',
                        position === 'popper' && '',
                    )}
                >
                    {children}
                </SelectPrimitive.Viewport>
                <SelectScrollDownButton />
            </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
    )
}

function SelectLabel({
    className,
    ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
    return (
        <SelectPrimitive.Label
            data-slot="select-label"
            className={cn('px-2 py-2 text-small text-text-muted', className)}
            {...props}
        />
    )
}

export type PzazSelectItemProps = Omit<
    React.ComponentProps<typeof SelectPrimitive.Item>,
    'prefix'
> & {
    prefix?: React.ReactNode
    /** A line under the label in the list (not in the closed select). */
    description?: React.ReactNode
}

function SelectItem({
    className,
    children,
    prefix,
    description,
    ...props
}: PzazSelectItemProps) {
    const itemText = (
        <SelectPrimitive.ItemText data-slot="select-item-text">
            <span className="flex min-w-0 items-center gap-[5px]">
                {prefix != null ? (
                    <span
                        data-slot="prefix"
                        className="flex size-4 shrink-0 items-center justify-center overflow-hidden text-text [&_img]:size-full [&_img]:object-cover"
                    >
                        {prefix}
                    </span>
                ) : null}

                <span className="min-w-0 flex-1 truncate">{children}</span>
            </span>
        </SelectPrimitive.ItemText>
    )
    return (
        <SelectPrimitive.Item
            data-slot="select-item"
            className={cn(
                'relative flex w-full cursor-default items-center gap-[5px] overflow-hidden rounded-sm py-2 pr-8 pl-2 text-small text-text outline-none select-none',
                'focus:bg-lilac focus:text-text',
                'data-disabled:pointer-events-none data-disabled:opacity-50',
                "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
                // Radix's ItemText drops `className`, so constrain its span from
                // here (via its data-slot) — without min-w-0 it can't shrink and
                // long labels overflow-clip instead of showing an ellipsis.
                '[&_[data-slot=select-item-text]]:min-w-0 [&_[data-slot=select-item-text]]:flex-1',
                className,
            )}
            {...props}
        >
            {description != null ? (
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="font-normal">{itemText}</span>
                    <span
                        data-slot="select-item-description"
                        className="text-text-muted"
                    >
                        {description}
                    </span>
                </span>
            ) : (
                itemText
            )}
            <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center text-purple">
                <SelectPrimitive.ItemIndicator>
                    <CheckIcon className="size-4" weight="bold" />
                </SelectPrimitive.ItemIndicator>
            </span>
        </SelectPrimitive.Item>
    )
}

function SelectSeparator({
    className,
    ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
    return (
        <SelectPrimitive.Separator
            data-slot="select-separator"
            className={cn(
                'pointer-events-none -mx-1 my-1 h-px bg-line',
                className,
            )}
            {...props}
        />
    )
}

function SelectScrollUpButton({
    className,
    ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
    return (
        <SelectPrimitive.ScrollUpButton
            data-slot="select-scroll-up-button"
            className={cn(
                "z-10 flex cursor-default items-center justify-center bg-white py-1 text-purple [&_svg:not([class*='size-'])]:size-2.5",
                className,
            )}
            {...props}
        >
            <CaretUpIcon weight="bold" />
        </SelectPrimitive.ScrollUpButton>
    )
}

function SelectScrollDownButton({
    className,
    ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
    return (
        <SelectPrimitive.ScrollDownButton
            data-slot="select-scroll-down-button"
            className={cn(
                "z-10 flex cursor-default items-center justify-center bg-white py-1 text-purple [&_svg:not([class*='size-'])]:size-2.5",
                className,
            )}
            {...props}
        >
            <CaretDownIcon weight="bold" />
        </SelectPrimitive.ScrollDownButton>
    )
}

SelectTrigger.displayName = 'SelectTrigger'

PzazSelect.SelectContent = SelectContent
PzazSelect.Group = SelectGroup
PzazSelect.Value = SelectValue
PzazSelect.Item = SelectItem
PzazSelect.Label = SelectLabel
PzazSelect.ScrollDownButton = SelectScrollDownButton
PzazSelect.Separator = SelectSeparator
PzazSelect.Trigger = SelectTrigger
PzazSelect.Content = SelectContent

export { PzazSelect, pzazSelectTriggerVariants }
