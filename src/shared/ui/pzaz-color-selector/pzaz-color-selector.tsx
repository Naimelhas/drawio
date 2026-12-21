import {
    CheckIcon,
    EyedropperIcon,
    PaletteIcon,
    PlusIcon,
    XIcon,
} from '@phosphor-icons/react'
import { Popover as PopoverPrimitive } from 'radix-ui'
import * as React from 'react'

import { cn } from '@/shared/lib/utils'

import {
    colorSwatchVariants,
    eyedropperButtonVariants,
    eyedropperIconSize,
    iconSize,
    type PzazColorSelectorSize,
} from './pzaz-color-selector-variants'
import { Button } from '@/shared/ui'
import { useTranslation } from 'react-i18next'

// The wheel's library downloads the first time the picker opens, not with
// every page that has a colour choice. If it can't be downloaded the picker
// keeps its swatches and hex field, without the wheel (no page reload: the
// script may hold unsaved typing).
const PzazColorWheel = React.lazy<
    React.ComponentType<{ color: string; onChange: (hex: string) => void }>
>(() =>
    import('./pzaz-color-wheel').then(
        (module) => ({ default: module.PzazColorWheel }),
        () => ({ default: () => null }),
    ),
)

/** A dark swatch gets a white tick so it stays visible. Reads #rgb and
 *  #rrggbb; anything else is treated as light. */
function isDarkColor(color: string): boolean {
    let hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color)?.[1]
    if (!hex) return false
    if (hex.length === 3) hex = hex.replace(/./g, '$&$&')
    const value = parseInt(hex, 16)
    const r = (value >> 16) & 255
    const g = (value >> 8) & 255
    const b = value & 255
    return 0.299 * r + 0.587 * g + 0.114 * b < 140
}

type BaseProps = {
    /** Predefined HEX colors to render as rounded squares. */
    colors: string[]
    /**
     * HEX colors that are fixed/predefined. Any color in `colors` not listed
     * here is treated as user-added (custom) and renders a delete "X" button.
     * Omit to treat all colors as fixed (no delete buttons).
     */
    fixedColors?: string[]
    /** Called with the custom color's HEX when its delete "X" is clicked. */
    onDeleteColor?: (color: string) => void
    size?: PzazColorSelectorSize
    disabled?: boolean
    className?: string
    /** Renders the trailing eyedropper button when provided. Opens native color picker dialog. */
    onEyedropperClick?: () => void
    /** Called with the picked HEX color after selecting in the color picker dialog. */
    onAddColor?: (color: string) => void
    onEditColor?: (color: string) => void
    /** Accessible label per swatch. Default: the hex string. */
    getColorLabel?: (color: string) => string
    eyedropperAriaLabel?: string
    /** The trailing button's icon. `'plus'` shows a "+" and renders the
     *  button without `onEyedropperClick`, for pickers that add a colour of
     *  your own (the Slides watermark). `'swatch'` makes it a swatch of
     *  the colour chosen, a palette on it, outlined light as the others (the
     *  shot page's Notes; on request). Default: the eyedropper. */
    addIcon?: 'eyedropper' | 'plus' | 'swatch'
    /** Keeps the picker at the right of the first row, the swatches wrapping
     *  beside it (`className` then styles the swatches' area). */
    pickerBeside?: boolean
    /** A first swatch that isn't one of `colors` (e.g. "Original colour"):
     *  either `color` (any CSS background, its tick on a small dark disc when
     *  `selected` so it shows on any colours) or `icon` (sized by the caller)
     *  on a plain square, outlined and filled light when `selected`.
     *  `separated` draws a thin line after it. */
    leadingSwatch?: {
        label: string
        icon?: React.ReactNode
        color?: string
        separated?: boolean
        selected: boolean
        onSelect: () => void
    }
    'aria-label'?: string
}

type SingleProps = BaseProps & {
    mode?: 'single'
    value?: string | null
    defaultValue?: string | null
    onValueChange?: (next: string | null) => void
}

type MultiProps = BaseProps & {
    mode: 'multi'
    value?: string[]
    defaultValue?: string[]
    onValueChange?: (next: string[]) => void
}

type PzazColorSelectorProps = SingleProps | MultiProps

function PzazColorSelector(props: PzazColorSelectorProps) {
    const {
        colors,
        fixedColors,
        onDeleteColor,
        size = 'medium',
        disabled = false,
        className,
        onEyedropperClick,
        onAddColor,
        onEditColor,
        getColorLabel,
        eyedropperAriaLabel,
        addIcon = 'eyedropper',
        leadingSwatch,
        pickerBeside = false,
        'aria-label': ariaLabel,
    } = props
    const AddIcon = addIcon === 'plus' ? PlusIcon : EyedropperIcon
    const swatchButton = addIcon === 'swatch'

    const { t } = useTranslation('design')

    const multi = props.mode === 'multi'

    const isControlled = props.value !== undefined
    const [internal, setInternal] = React.useState<string | string[] | null>(
        () => props.defaultValue ?? (multi ? [] : null),
    )
    const current = isControlled ? (props.value ?? null) : internal
    // The swatch button's colour: the one chosen (single mode).
    const swatchColor =
        swatchButton && typeof current === 'string' ? current : null

    const selectedSet = React.useMemo(() => {
        const norm = (c: string) => c.toLowerCase()
        if (multi)
            return new Set(((current as string[] | null) ?? []).map(norm))
        return new Set(current ? [norm(current as string)] : [])
    }, [multi, current])

    // Colors not in fixedColors are user-added (custom) and get a delete "X".
    // Undefined fixedColors -> all colors fixed (no delete buttons).
    const fixedSet = React.useMemo(() => {
        if (!fixedColors) return null
        return new Set(fixedColors.map((c) => c.toLowerCase()))
    }, [fixedColors])

    function commit(next: string | string[] | null) {
        if (!isControlled) setInternal(next)
        if (multi) {
            ;(props as MultiProps).onValueChange?.(next as string[])
        } else {
            ;(props as SingleProps).onValueChange?.(next as string | null)
        }
    }

    const [pickerOpen, setPickerOpen] = React.useState(false)
    const [draftColor, setDraftColor] = React.useState('#FF00FF')

    // True until the first pick of the current picker session commits. First
    // pick -> onAddColor (append a swatch), every pick after -> onEditColor
    // (mutate that same swatch). A ref, not state, so consecutive drag frames
    // read the up-to-date value synchronously instead of a stale render.
    const firstPickRef = React.useRef(true)

    const debounceRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
    const latestRef = React.useRef(draftColor)
    const onAddColorRef = React.useRef(onAddColor)
    const onEditColorRef = React.useRef(onEditColor)
    React.useEffect(() => {
        onAddColorRef.current = onAddColor
        onEditColorRef.current = onEditColor
    })

    React.useEffect(
        () => () => {
            if (debounceRef.current !== null) clearTimeout(debounceRef.current)
        },
        [],
    )

    function handlePickerOpenChange(open: boolean) {
        setPickerOpen(open)
        if (open) {
            firstPickRef.current = true
            onEyedropperClick?.()
        }
    }

    function handleDraftChange(next: string) {
        latestRef.current = next
        setDraftColor(next)
        if (debounceRef.current !== null) clearTimeout(debounceRef.current)
        debounceRef.current = setTimeout(() => {
            debounceRef.current = null

            if (firstPickRef.current) {
                firstPickRef.current = false
                onAddColorRef.current?.(latestRef.current)
            } else {
                onEditColorRef.current?.(latestRef.current)
            }
        }, 150)
    }

    function handleSelect(color: string) {
        if (multi) {
            const arr = (current as string[] | null) ?? []
            const next = arr.includes(color)
                ? arr.filter((c) => c !== color)
                : [...arr, color]
            commit(next)
        } else {
            const next = current === color ? null : color
            commit(next)
        }
    }

    const swatches = (
        <>
            {leadingSwatch ? (
                <>
                    <Button
                        type="button"
                        data-slot="color-swatch-leading"
                        role={multi ? undefined : 'radio'}
                        aria-checked={
                            multi ? undefined : leadingSwatch.selected
                        }
                        aria-pressed={
                            multi ? leadingSwatch.selected : undefined
                        }
                        aria-label={leadingSwatch.label}
                        title={leadingSwatch.label}
                        disabled={disabled}
                        onClick={leadingSwatch.onSelect}
                        style={
                            leadingSwatch.color
                                ? { background: leadingSwatch.color }
                                : undefined
                        }
                        className={cn(
                            colorSwatchVariants({
                                size,
                                selected: leadingSwatch.selected,
                            }),
                            'active:!scale-100 active:!translate-y-0 cursor-pointer text-purple',
                            leadingSwatch.color
                                ? null
                                : leadingSwatch.selected
                                  ? 'bg-lilac'
                                  : 'bg-white',
                        )}
                    >
                        {leadingSwatch.color ? (
                            leadingSwatch.selected ? (
                                // On a dark disc: a white tick alone was lost
                                // on the pink or yellow half (review).
                                <span
                                    data-slot="color-swatch-leading-tick"
                                    className="inline-flex items-center justify-center rounded-full bg-dark-surface p-0.5 text-on-dark"
                                >
                                    <CheckIcon
                                        className={iconSize[size]}
                                        weight="bold"
                                    />
                                </span>
                            ) : null
                        ) : (
                            leadingSwatch.icon
                        )}
                    </Button>
                    {leadingSwatch.separated ? (
                        <span
                            aria-hidden
                            data-slot="color-swatch-separator"
                            className="w-px self-stretch bg-line"
                        />
                    ) : null}
                </>
            ) : null}
            {colors.map((color) => {
                const selected = selectedSet.has(color.toLowerCase())
                const custom = fixedSet
                    ? !fixedSet.has(color.toLowerCase())
                    : false
                const deletable = custom && !!onDeleteColor && !disabled
                return (
                    <div key={color} className="relative inline-flex">
                        <Button
                            type="button"
                            data-slot="color-swatch"
                            role={multi ? undefined : 'radio'}
                            aria-checked={multi ? undefined : selected}
                            aria-pressed={multi ? selected : undefined}
                            aria-label={getColorLabel?.(color) ?? color}
                            disabled={disabled}
                            style={{ backgroundColor: color }}
                            onClick={() => handleSelect(color)}
                            className={cn(
                                colorSwatchVariants({ size, selected }),
                                'active:!scale-100 active:!translate-y-0 cursor-pointer',
                            )}
                        >
                            {selected ? (
                                <CheckIcon
                                    className={cn(
                                        iconSize[size],
                                        isDarkColor(color)
                                            ? 'text-on-dark'
                                            : 'text-purple',
                                    )}
                                    weight="bold"
                                />
                            ) : null}
                        </Button>
                        {deletable ? (
                            <button
                                type="button"
                                data-slot="color-swatch-delete"
                                aria-label={t(
                                    'pzazColorSelector.deleteColor',
                                    'Delete color',
                                )}
                                onClick={(e) => {
                                    e.stopPropagation()
                                    onDeleteColor?.(color)
                                }}
                                className="absolute -top-1 -right-1 inline-flex size-3.5 items-center justify-center rounded-full border border-line bg-white text-text shadow-sm outline-none transition-[box-shadow] duration-200 hover:shadow-[0px_0px_0px_2px_var(--lilac)] focus-visible:shadow-[0px_0px_0px_2px_var(--lilac)]"
                            >
                                <XIcon className="size-2" weight="bold" />
                            </button>
                        ) : null}
                    </div>
                )
            })}
        </>
    )
    const picker =
        onEyedropperClick || addIcon !== 'eyedropper' ? (
            <PopoverPrimitive.Root
                open={pickerOpen}
                onOpenChange={handlePickerOpenChange}
            >
                <PopoverPrimitive.Trigger
                    type="button"
                    data-slot="color-eyedropper"
                    data-icon={addIcon}
                    aria-label={
                        eyedropperAriaLabel ??
                        t(
                            'pzazColorSelector.pickCustomColor',
                            'Pick a custom color',
                        )
                    }
                    title={swatchButton ? eyedropperAriaLabel : undefined}
                    disabled={disabled}
                    style={
                        swatchColor
                            ? { backgroundColor: swatchColor }
                            : undefined
                    }
                    className={cn(
                        swatchButton
                            ? colorSwatchVariants({ size })
                            : eyedropperButtonVariants({ size }),
                        swatchButton &&
                            'cursor-pointer bg-white outline-none hover:border-lilac',
                    )}
                >
                    {swatchButton ? (
                        <PaletteIcon
                            className={cn(
                                eyedropperIconSize[size],
                                swatchColor && isDarkColor(swatchColor)
                                    ? 'text-on-dark'
                                    : 'text-purple',
                            )}
                        />
                    ) : (
                        <AddIcon
                            className={cn(
                                eyedropperIconSize[size],
                                'text-purple',
                            )}
                            weight={addIcon === 'plus' ? 'bold' : 'regular'}
                        />
                    )}
                </PopoverPrimitive.Trigger>
                <PopoverPrimitive.Portal>
                    <PopoverPrimitive.Content
                        data-slot="color-picker-dialog"
                        align="start"
                        sideOffset={8}
                        className="z-50 rounded-lg border border-line bg-white shadow-md data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
                    >
                        <React.Suspense fallback={null}>
                            <PzazColorWheel
                                color={draftColor}
                                onChange={handleDraftChange}
                            />
                        </React.Suspense>
                    </PopoverPrimitive.Content>
                </PopoverPrimitive.Portal>
            </PopoverPrimitive.Root>
        ) : null

    const root = {
        'data-slot': 'pzaz-color-selector',
        'data-size': size,
        role: multi ? 'group' : 'radiogroup',
        'aria-label': ariaLabel,
    }
    if (!pickerBeside) {
        return (
            <div {...root} className={cn('flex flex-wrap gap-2', className)}>
                {swatches}
                {picker}
            </div>
        )
    }
    // The picker sits beside the swatches, at the right of their first row,
    // still inside the group.
    return (
        <div {...root} className="flex items-start gap-1.5">
            <div
                className={cn('flex min-w-0 flex-1 flex-wrap gap-2', className)}
            >
                {swatches}
            </div>
            {picker}
        </div>
    )
}

export { PzazColorSelector }
export type {
    PzazColorSelectorProps,
    PzazColorSelectorSize,
    SingleProps as PzazColorSelectorSingleProps,
}
