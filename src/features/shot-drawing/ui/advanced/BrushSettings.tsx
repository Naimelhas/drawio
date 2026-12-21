import { useId, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { EyedropperIcon, TrashIcon } from '@phosphor-icons/react'
import {
    PzazColorSelector,
    PzazIconButton,
    PzazSlider,
    PzazSwitch,
} from '@/shared/ui'

import {
    BRUSH_SLIDER_STEPS,
    BRUSH_SWATCHES,
    type BrushSettings as Settings,
} from '../../model/brushSettings'
import type { SteadyLevel } from '../../engine/brushes'
import type { BrushId } from './brushes'
import { useBrushNames } from './BrushRow'

function useBrushHints(): Record<BrushId, string> {
    const { t } = useTranslation('draw')
    return {
        fineliner: t(
            'drawShot.hints.fineliner',
            'Even, crisp lines for clean-up and inks',
        ),
        'fountain-pen': t(
            'drawShot.hints.fountainPen',
            'An angled nib, thin and thick by direction',
        ),
        'graphite-pencil': t(
            'drawShot.hints.graphitePencil',
            'Grainy, soft grey that builds up',
        ),
        'sketch-pencil': t(
            'drawShot.hints.sketchPencil',
            'Soft, dark and tapering, with a rough graphite edge',
        ),
        'felt-tip-marker': t(
            'drawShot.hints.feltTipMarker',
            'Broad and see-through, darker where strokes cross',
        ),
        'round-paintbrush': t(
            'drawShot.hints.roundPaintbrush',
            'Soft and tapering, swells as you press',
        ),
        'bevel-eraser': t(
            'drawShot.hints.bevelEraser',
            'Rubs out with a slanted edge',
        ),
    }
}

export function useSwatchNames(): Record<
    (typeof BRUSH_SWATCHES)[number],
    string
> {
    const { t } = useTranslation('draw')
    return {
        'var(--drawing-black)': t('drawShot.colours.black', 'Black'),
        'var(--text-muted)': t('drawShot.colours.grey', 'Grey'),
        'var(--drawing-purple)': t('drawShot.colours.purple', 'Purple'),
        'var(--drawing-pink)': t('drawShot.colours.pink', 'Pink'),
        'var(--drawing-red)': t('drawShot.colours.red', 'Red'),
        'var(--drawing-blue)': t('drawShot.colours.blue', 'Blue'),
        'var(--drawing-green)': t('drawShot.colours.green', 'Green'),
    }
}

export const isSwatch = (colour: string) =>
    (BRUSH_SWATCHES as readonly string[]).includes(colour)

/** A setting's name, with its value on the right. */
export function Row({
    id,
    label,
    value,
    children,
}: {
    id: string
    label: string
    value?: string
    children: ReactNode
}) {
    return (
        <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
                <span id={id} className="text-body-strong">
                    {label}
                </span>
                {value && (
                    <span className="text-body text-text-muted">{value}</span>
                )}
            </div>
            {children}
        </div>
    )
}

/**
 * The brush in use's settings, in the panel on the right while a brush is
 * picked: its name, its size (a slider along its own scale, on to at least
 * 50 px), its colour (none for the eraser) with + for one of your own and
 * Pick a colour from the drawing, opacity, Steady line, and Thicker when
 * you press harder.
 */
export function BrushSettings({
    brush,
    settings,
    onChange,
    picking,
    onPicking,
}: {
    brush: BrushId
    settings: Settings
    onChange: (change: Partial<Settings>) => void
    /** Pick a colour from the drawing is on. */
    picking: boolean
    onPicking: (on: boolean) => void
}) {
    const { t } = useTranslation('draw')
    const id = useId()
    const swatchNames = useSwatchNames()
    const name = useBrushNames()[brush]
    const hint = useBrushHints()[brush]
    const steadyNames = [
        t('drawShot.steady.off', 'Off'),
        t('drawShot.steady.low', 'Low'),
        t('drawShot.steady.medium', 'Medium'),
        t('drawShot.steady.high', 'High'),
    ]
    const pxLabel = (size: number) =>
        t('drawShot.sizePx', '{{size}} px', { size })
    const colours = isSwatch(settings.colour)
        ? [...BRUSH_SWATCHES]
        : [...BRUSH_SWATCHES, settings.colour]
    const steps = BRUSH_SLIDER_STEPS[brush]
    const at = Math.max(0, steps.indexOf(settings.size))
    return (
        <section
            aria-label={t('drawShot.brushSettings', 'Brush settings')}
            className="flex flex-col gap-4 border-t border-line px-4 py-3"
        >
            <div>
                <h2 className="text-body-strong">{name}</h2>
                <p className="text-small text-text-muted">{hint}</p>
            </div>
            <Row
                id={`${id}-size`}
                label={t('drawShot.size', 'Size')}
                value={pxLabel(settings.size)}
            >
                <PzazSlider
                    aria-label={t('drawShot.size', 'Size')}
                    min={0}
                    max={steps.length - 1}
                    step={1}
                    value={[at]}
                    onValueChange={([index]) =>
                        onChange({ size: steps[index] })
                    }
                    showValue={false}
                    size="small"
                />
            </Row>
            {brush !== 'bevel-eraser' && (
                <Row id={`${id}-colour`} label={t('drawShot.colour', 'Colour')}>
                    <div className="flex items-center gap-2">
                        <PzazColorSelector
                            aria-label={t('drawShot.colour', 'Colour')}
                            colors={colours}
                            fixedColors={[...BRUSH_SWATCHES]}
                            value={settings.colour}
                            onValueChange={(colour) =>
                                colour && onChange({ colour })
                            }
                            onAddColor={(colour) => onChange({ colour })}
                            onEditColor={(colour) => onChange({ colour })}
                            onDeleteColor={() =>
                                onChange({ colour: BRUSH_SWATCHES[0] })
                            }
                            getColorLabel={(colour) =>
                                isSwatch(colour)
                                    ? swatchNames[
                                          colour as (typeof BRUSH_SWATCHES)[number]
                                      ]
                                    : t('drawShot.colours.own', 'Your colour')
                            }
                            addIcon="plus"
                            eyedropperAriaLabel={t(
                                'drawShot.colours.add',
                                'Add your own colour',
                            )}
                        />
                        <PzazIconButton
                            label={t(
                                'drawShot.picker.tool',
                                'Pick a colour from the drawing (I)',
                            )}
                            pressed={picking}
                            onClick={() => onPicking(!picking)}
                        >
                            <EyedropperIcon aria-hidden />
                        </PzazIconButton>
                    </div>
                </Row>
            )}
            <Row
                id={`${id}-opacity`}
                label={t('drawShot.opacity', 'Opacity')}
                value={`${settings.opacity}%`}
            >
                <PzazSlider
                    aria-label={t('drawShot.opacity', 'Opacity')}
                    min={10}
                    max={100}
                    step={5}
                    value={[settings.opacity]}
                    onValueChange={([opacity]) => onChange({ opacity })}
                    showValue={false}
                    size="small"
                />
            </Row>
            <Row
                id={`${id}-steady`}
                label={t('drawShot.steadyLine', 'Steady line')}
                value={steadyNames[settings.steady]}
            >
                <PzazSlider
                    aria-label={t('drawShot.steadyLine', 'Steady line')}
                    min={0}
                    max={3}
                    step={1}
                    value={[settings.steady]}
                    onValueChange={([steady]) =>
                        onChange({ steady: steady as SteadyLevel })
                    }
                    showValue={false}
                    size="small"
                />
            </Row>
            <div className="flex items-center justify-between gap-3">
                <label htmlFor={`${id}-pressure`} className="text-body">
                    {t('drawShot.pressure', 'Thicker when you press harder')}
                </label>
                <PzazSwitch
                    id={`${id}-pressure`}
                    size="small"
                    checked={settings.pressure}
                    onCheckedChange={(pressure) => onChange({ pressure })}
                />
            </div>
        </section>
    )
}

/**
 * The lines picked with the cursor's settings, in the panel while some are
 * picked: their colour (with + for one of your own), set on every picked
 * line at once. Rubbed-out lines (the eraser's) have none and are left.
 * The bin beside the title deletes them, as Delete does (on request).
 */
export function SelectionSettings({
    count,
    colour,
    onColour,
    onDelete,
}: {
    /** How many lines are picked. */
    count: number
    /** Their colour, when they share one. */
    colour?: string
    onColour: (colour: string) => void
    onDelete: () => void
}) {
    const { t } = useTranslation('draw')
    const id = useId()
    const swatchNames = useSwatchNames()
    const colours =
        !colour || isSwatch(colour)
            ? [...BRUSH_SWATCHES]
            : [...BRUSH_SWATCHES, colour]
    return (
        <section
            aria-label={t('drawShot.selection.title', 'Picked lines')}
            className="flex flex-col gap-4 border-t border-line px-4 py-3"
        >
            <div className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                    <h2 className="text-body-strong">
                        {count === 1
                            ? t('drawShot.selection.one', 'One line picked')
                            : t(
                                  'drawShot.selection.many',
                                  '{{n}} lines picked',
                                  {
                                      n: count,
                                  },
                              )}
                    </h2>
                    <p className="text-small text-text-muted">
                        {t(
                            'drawShot.selection.hint',
                            'Drag them to move them, or press Delete to remove them.',
                        )}
                    </p>
                </div>
                <PzazIconButton
                    tone="danger"
                    label={t(
                        'drawShot.selection.delete',
                        'Delete the picked lines',
                    )}
                    onClick={onDelete}
                >
                    <TrashIcon aria-hidden />
                </PzazIconButton>
            </div>
            <Row id={`${id}-colour`} label={t('drawShot.colour', 'Colour')}>
                <PzazColorSelector
                    aria-label={t('drawShot.colour', 'Colour')}
                    colors={colours}
                    fixedColors={[...BRUSH_SWATCHES]}
                    value={colour ?? null}
                    onValueChange={(picked) => picked && onColour(picked)}
                    onAddColor={onColour}
                    onEditColor={onColour}
                    onDeleteColor={() => onColour(BRUSH_SWATCHES[0])}
                    getColorLabel={(each) =>
                        isSwatch(each)
                            ? swatchNames[
                                  each as (typeof BRUSH_SWATCHES)[number]
                              ]
                            : t('drawShot.colours.own', 'Your colour')
                    }
                    addIcon="plus"
                    eyedropperAriaLabel={t(
                        'drawShot.colours.add',
                        'Add your own colour',
                    )}
                />
            </Row>
        </section>
    )
}
