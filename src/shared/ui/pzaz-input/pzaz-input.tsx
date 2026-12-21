import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/shared/lib/utils'

/**
 * Pzaz Design System — Input field sizes (Figma: 828-1592 large, 828-1807 medium, 828-2034 small).
 */
const pzazInputVariants = cva(
    [
        'w-full min-w-0 border border-solid border-purple-soft bg-white font-sans font-normal text-text',
        'placeholder:text-subtle placeholder:capitalize',
        'transition-colors duration-150 outline-none',
        'focus-visible:border-purple focus-visible:ring-1 focus-visible:ring-purple',
        'disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-paper disabled:text-subtle disabled:border-line',
        'aria-invalid:border-error-bright aria-invalid:focus-visible:border-error-bright aria-invalid:focus-visible:ring-error-bright',
        'file:mr-3 file:inline-flex file:cursor-pointer file:items-center file:border-0 file:bg-transparent file:text-text',
    ].join(' '),
    {
        variants: {
            size: {
                large: 'h-[45px] rounded-sm px-2.5 py-[9px] text-body-lg file:h-8 file:rounded-sm file:px-2 file:text-button',
                medium: 'h-[35px] rounded-sm px-2.5 py-[7px] text-body file:h-7 file:rounded-sm file:px-2 file:text-small-strong',
                small: 'h-6 rounded-sm px-2 py-1 text-small file:h-5 file:rounded-sm file:px-1.5 file:text-small-strong',
            },
        },
        defaultVariants: {
            size: 'medium',
        },
    },
)

/** Phosphor / SVG scale inside prefix or suffix (Figma 828-1686). */
const affixSvgClassName: Record<
    NonNullable<VariantProps<typeof pzazInputVariants>['size']>,
    string
> = {
    large: '[&_svg]:size-4',
    medium: '[&_svg]:size-[14px]',
    small: '[&_svg]:size-3',
}

/**
 * Use on `<button type="button">` inside `suffix` (password visibility, etc.) —
 * Figma Pzaz DS Input password (2200-820).
 */
export function pzazInputSuffixButtonClassName(
    inputSize: NonNullable<
        VariantProps<typeof pzazInputVariants>['size']
    > = 'medium',
) {
    const hit =
        inputSize === 'small'
            ? 'size-6'
            : inputSize === 'medium'
              ? 'size-8'
              : 'size-9'

    return cn(
        'inline-flex shrink-0 items-center justify-center rounded-sm border-0 bg-transparent p-0 text-inherit',
        hit,
        'cursor-pointer text-text-muted hover:text-primary-dark-500',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-0',
    )
}

export type PzazInputSize = NonNullable<
    VariantProps<typeof pzazInputVariants>['size']
>

export type PzazInputProps = Omit<
    React.ComponentProps<'input'>,
    'size' | 'prefix'
> &
    VariantProps<typeof pzazInputVariants> & {
        /**
         * Optional leading icon (decorative); text inset matches Pzaz DS prefix layout.
         */
        prefix?: React.ReactNode
        /**
         * Optional trailing slot (e.g. password visibility). Pass `<button type="button">` for
         * interactive controls — Figma 2200-820; pair with {@link inputSuffixButtonClassName}.
         */
        suffix?: React.ReactNode
    }

const PzazInput = React.forwardRef<HTMLInputElement, PzazInputProps>(
    function Input(
        { className, type, size, prefix, suffix, disabled, ...props },
        ref,
    ) {
        const resolvedSize = size ?? 'medium'
        const hasAffix = Boolean(prefix) || Boolean(suffix)

        const inputClassName = cn(
            pzazInputVariants({ size }),
            prefix && 'pl-9',
            suffix && 'pr-10',
            type === 'file' && 'flex items-center py-0',
            className,
        )

        const control = (
            <input
                ref={ref}
                type={type}
                data-slot="input"
                data-size={resolvedSize}
                className={inputClassName}
                {...props}
                disabled={disabled}
            />
        )

        if (!hasAffix) {
            return control
        }

        return (
            <div
                className="relative w-full min-w-0"
                data-slot="input-affix-root"
            >
                {prefix ? (
                    <span
                        aria-hidden
                        className={cn(
                            'pointer-events-none absolute left-2.5 top-1/2 z-[1] inline-flex -translate-y-1/2 items-center justify-center text-text-muted',
                            affixSvgClassName[resolvedSize],
                        )}
                        data-slot="input-prefix"
                    >
                        {prefix}
                    </span>
                ) : null}
                {suffix ? (
                    <span
                        className={cn(
                            'absolute inset-y-0 right-2.5 z-[1] flex items-center justify-center text-text-muted',
                            affixSvgClassName[resolvedSize],
                            disabled && 'pointer-events-none opacity-50',
                        )}
                        data-slot="input-suffix"
                    >
                        {suffix}
                    </span>
                ) : null}
                {control}
            </div>
        )
    },
)

export { PzazInput, pzazInputVariants }
