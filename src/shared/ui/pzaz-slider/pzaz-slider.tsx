import { cva, type VariantProps } from 'class-variance-authority'
import { Slider as SliderPrimitive } from 'radix-ui'
import * as React from 'react'

import { cn } from '@/shared/lib/utils'

const sliderVariants = cva('flex items-center', {
    variants: {
        size: {
            small: 'gap-2',
            medium: 'gap-3',
            large: 'gap-[14px]',
        },
        orientation: {
            horizontal: 'w-full',
            // Vertical sliders stack track-then-value and need an explicit
            // height, since a track can't grow along an unconstrained axis.
            vertical: 'h-full flex-col',
        },
    },
    defaultVariants: {
        size: 'medium',
        orientation: 'horizontal',
    },
})

// The track's *thickness* — height when horizontal, width when vertical.
const trackThickness = {
    horizontal: {
        small: 'h-[6.67px] w-full',
        medium: 'h-2.5 w-full',
        large: 'h-3 w-full',
    },
    vertical: {
        small: 'w-[6.67px] h-full',
        medium: 'w-2.5 h-full',
        large: 'w-3 h-full',
    },
} as const

const labelStyles = {
    small: 'w-7 text-small',
    medium: 'w-[30px] text-small',
    large: 'w-9 text-body',
} as const

const thumbSize = {
    small: 'size-3.5',
    medium: 'size-[20px]',
    large: 'size-[22px]',
} as const

// With `valueInThumb` the thumb is a rounded rectangle holding a two-digit
// value, lying flat on a horizontal slider and standing up on a vertical one.
// A horizontal thumb grows past its width for longer labels ("100%", "2.5s").
const labelThumbSize = {
    horizontal: {
        small: 'h-4 min-w-6 px-1 text-small-strong',
        medium: 'h-5 min-w-7 px-1 text-small-strong',
        large: 'h-[22px] min-w-8 px-1 text-small-strong',
    },
    vertical: {
        small: 'h-6 w-5 text-small-strong',
        medium: 'h-7 w-6 text-small-strong',
        large: 'h-8 w-7 text-small-strong',
    },
} as const

type PzazSliderProps = {
    /** Render the value label — to the right when horizontal, below when
     *  vertical. Default `true`. */
    showValue?: boolean
    /** `percent` → `(value-min)/(max-min)*100`%; `value` → raw value. Default `percent`. */
    valueFormat?: 'percent' | 'value'
    /** Draw the thumb as a rounded rectangle showing the position as a
     *  two-digit number (00–99) instead of a separate value label. */
    valueInThumb?: boolean
    /** With `valueInThumb`, replaces the default two-digit position label —
     *  e.g. a signed scale centred on zero. Receives the raw value. */
    formatThumbValue?: (value: number) => string
    /** With `valueFormat="value"`, how the value label reads (e.g. "+1.3"
     *  for a value kept in tenths). Receives the raw value. */
    formatValue?: (value: number) => string
    /** The slider's zero is in the middle: the track fills from there to the
     *  thumb instead of from its start. Needs `value`. */
    centred?: boolean
    /** `soft` → a light purple thumb with purple text on the light purple
     *  track (the Slides sliders and others, on request). `inverted` → the
     *  camera sliders' purple thumb with light text, with no line or shadow,
     *  on the same track (on request). Default `default`. */
    tone?: 'default' | 'soft' | 'inverted'
    // `orientation` is deliberately taken from Radix's own props rather than the
    // cva variants, which would widen it to allow `null`.
} & Omit<VariantProps<typeof sliderVariants>, 'orientation'> &
    React.ComponentProps<typeof SliderPrimitive.Root>

function PzazSlider({
    className,
    size = 'medium',
    showValue = true,
    valueFormat = 'percent',
    valueInThumb = false,
    formatThumbValue,
    formatValue,
    centred = false,
    tone = 'default',
    orientation = 'horizontal',
    defaultValue,
    value,
    min = 0,
    max = 100,
    'aria-label': ariaLabel,
    ...props
}: PzazSliderProps) {
    const _size = size ?? 'medium'
    const _orientation = orientation ?? 'horizontal'

    const _values = React.useMemo(
        () =>
            Array.isArray(value)
                ? value
                : Array.isArray(defaultValue)
                  ? defaultValue
                  : [min, max],
        [value, defaultValue, min, max],
    )

    const current = _values[_values.length - 1] ?? min
    const label =
        valueFormat === 'percent'
            ? `${Math.round(((current - min) / (max - min)) * 100)}%`
            : (formatValue?.(current) ?? `${current}`)
    const position = ((current - min) / (max - min)) * 100
    const centredStart = `${Math.min(50, position)}%`
    const centredLength = `${Math.abs(position - 50)}%`
    const thumbLabel = (thumbValue: number) =>
        String(
            Math.min(
                99,
                Math.max(
                    0,
                    Math.round(((thumbValue - min) / (max - min)) * 100),
                ),
            ),
        ).padStart(2, '0')

    return (
        <div
            data-slot="pzaz-slider"
            className={cn(
                sliderVariants({ size: _size, orientation: _orientation }),
                className,
            )}
        >
            <SliderPrimitive.Root
                data-slot="slider"
                defaultValue={defaultValue}
                value={value}
                min={min}
                max={max}
                orientation={_orientation}
                className={cn(
                    'relative flex grow touch-none items-center select-none data-disabled:opacity-50',
                    _orientation === 'vertical' && 'flex-col justify-center',
                )}
                {...props}
            >
                <SliderPrimitive.Track
                    data-slot="slider-track"
                    className={cn(
                        'relative grow overflow-hidden rounded-full',
                        // Never grey (on request): light purple, so the
                        // track still shows on a white panel.
                        'bg-lilac',
                        trackThickness[_orientation][_size],
                    )}
                >
                    {centred ? (
                        // Radix's Range always starts at the track's start.
                        <span
                            data-slot="slider-range"
                            className={cn(
                                'absolute bg-purple-soft select-none',
                                _orientation === 'vertical'
                                    ? 'w-full'
                                    : 'h-full',
                            )}
                            style={
                                _orientation === 'vertical'
                                    ? {
                                          bottom: centredStart,
                                          height: centredLength,
                                      }
                                    : {
                                          left: centredStart,
                                          width: centredLength,
                                      }
                            }
                        />
                    ) : (
                        <SliderPrimitive.Range
                            data-slot="slider-range"
                            className={cn(
                                'absolute rounded-full bg-purple-soft select-none',
                                _orientation === 'vertical'
                                    ? 'w-full'
                                    : 'h-full',
                            )}
                        />
                    )}
                </SliderPrimitive.Track>
                {Array.from({ length: _values.length }, (_, index) => (
                    <SliderPrimitive.Thumb
                        data-slot="slider-thumb"
                        key={index}
                        // Radix puts role="slider" on the Thumb, not the Root, so
                        // an aria-label left on the Root would leave the control
                        // nameless to assistive tech. Only a single-thumb slider
                        // can borrow the label — with a range, one name for both
                        // thumbs would be worse than none.
                        aria-label={
                            _values.length === 1 ? ariaLabel : undefined
                        }
                        className={cn(
                            'block after:absolute after:-inset-2',
                            // No line or shadow round the soft or inverted
                            // thumb (on request), only a ring for the
                            // keyboard.
                            tone === 'soft'
                                ? 'bg-lilac outline-none focus-visible:ring-2 focus-visible:ring-ring'
                                : tone === 'inverted'
                                  ? 'bg-purple outline-none focus-visible:ring-2 focus-visible:ring-ring'
                                  : 'bg-purple shadow-[0px_0px_2.67px_-0.67px_var(--knob-shadow)] outline outline-line',
                            valueInThumb
                                ? cn(
                                      'flex items-center justify-center rounded-sm font-sans tabular-nums select-none',
                                      tone === 'soft'
                                          ? 'text-purple'
                                          : 'text-primary-foreground',
                                      labelThumbSize[_orientation][_size],
                                  )
                                : cn('rounded-full', thumbSize[_size]),
                        )}
                    >
                        {valueInThumb ? (
                            // text-box trims the font's ascender and descender
                            // space down to the digits' own height, so flex
                            // centres the glyphs rather than a lopsided line
                            // box. It only applies to block containers, so it
                            // sits on this wrapper — on the flex thumb itself
                            // it was ignored and the number sat off-centre.
                            <span className="block [text-box:trim-both_cap_alphabetic]">
                                {(formatThumbValue ?? thumbLabel)(
                                    _values[index] ?? min,
                                )}
                            </span>
                        ) : null}
                    </SliderPrimitive.Thumb>
                ))}
            </SliderPrimitive.Root>
            {showValue && !valueInThumb ? (
                <span
                    data-slot="slider-value"
                    className={cn(
                        'shrink-0 font-sans font-normal text-text',
                        labelStyles[_size],
                        _orientation === 'vertical'
                            ? 'text-center'
                            : 'text-right',
                    )}
                >
                    {label}
                </span>
            ) : null}
        </div>
    )
}

/** A `formatThumbValue` for a slider centred on neutral: -10 at `min`, 0 in
 * the middle and +10 at `max` (on request). */
function centredThumbValue(min: number, max: number) {
    return (value: number) => {
        const step = Math.round(((value - min) / (max - min)) * 20 - 10)
        return step > 0 ? `+${step}` : String(step)
    }
}

export { PzazSlider, centredThumbValue }
export type { PzazSliderProps }
