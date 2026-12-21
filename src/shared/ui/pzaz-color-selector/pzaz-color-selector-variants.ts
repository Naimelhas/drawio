import { cva } from 'class-variance-authority'

export type PzazColorSelectorSize = 'small' | 'medium' | 'large'

export const colorSwatchVariants = cva(
    [
        'border border-line',
        'relative inline-flex shrink-0 items-center justify-center rounded-md',
        'appearance-none p-0 transition-[box-shadow] duration-200',
        'focus-visible:shadow-[0px_0px_0px_2.5px_var(--lilac)]',
        'disabled:cursor-not-allowed disabled:opacity-50',
    ].join(' '),
    {
        variants: {
            size: {
                small: 'size-5',
                medium: 'size-6',
                large: 'size-7',
            },
            selected: {
                true: 'border-purple',
                false: '',
            },
        },
        defaultVariants: { size: 'medium', selected: false },
    },
)

export const eyedropperButtonVariants = cva(
    [
        'inline-flex shrink-0 items-center justify-center rounded-md',
        'border border-purple bg-white text-text',
        'outline-none transition-[box-shadow] duration-200',
        'hover:shadow-[0px_0px_0px_2.5px_var(--lilac)]',
        'focus-visible:shadow-[0px_0px_0px_2.5px_var(--lilac)]',
        'disabled:cursor-not-allowed disabled:opacity-50',
    ].join(' '),
    {
        variants: {
            size: {
                small: 'size-5',
                medium: 'size-6',
                large: 'size-7',
            },
        },
        defaultVariants: { size: 'medium' },
    },
)

// icon size per swatch size (parallels PzazSlider thumbSize map)
export const iconSize = {
    small: 'size-2',
    medium: 'size-2.5',
    large: 'size-3.5',
} as const

// The picker's icon: bigger than the tick, so it reads like the other icons
// (on request).
export const eyedropperIconSize = {
    small: 'size-3.5',
    medium: 'size-4',
    large: 'size-5',
} as const
