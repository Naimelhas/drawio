import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import circle from '@/assets/paper-shapes/circle.png'
import hexagon from '@/assets/paper-shapes/hexagon.png'
import pentagon from '@/assets/paper-shapes/pentagon.png'
import rectangle from '@/assets/paper-shapes/rectangle.png'
import semiCircle from '@/assets/paper-shapes/semi-circle.png'
import square from '@/assets/paper-shapes/square.png'
import triangle from '@/assets/paper-shapes/triangle.png'
import { PzazColorSelector, PzazSlider, PzazTileButton } from '@/shared/ui'

import { BRUSH_SWATCHES } from '../../model/brushSettings'
import { isSwatch, Row, useSwatchNames } from './BrushSettings'
import {
    MAX_THICKNESS,
    PAPER_SHAPES,
    SHAPE_FILL,
    type PaperShape,
    type SketchShape,
} from './shapes'
import { SHAPE_DRAG_TYPE } from './SketchCanvas'

const PICTURES: Record<PaperShape, string> = {
    circle,
    hexagon,
    pentagon,
    rectangle,
    'semi-circle': semiCircle,
    square,
    triangle,
}

/** The shapes' names. */
export function usePaperShapeNames(): Record<PaperShape, string> {
    const { t } = useTranslation('draw')
    return {
        circle: t('drawShot.shapes.circle', 'Circle'),
        hexagon: t('drawShot.shapes.hexagon', 'Hexagon'),
        pentagon: t('drawShot.shapes.pentagon', 'Pentagon'),
        rectangle: t('drawShot.shapes.rectangle', 'Rectangle'),
        'semi-circle': t('drawShot.shapes.semiCircle', 'Half circle'),
        square: t('drawShot.shapes.square', 'Square'),
        triangle: t('drawShot.shapes.triangle', 'Triangle'),
    }
}

/**
 * Paper shapes, opened in the panel: the seven shapes, by name. Clicked,
 * one goes in the middle of the frame; dragged, it goes where it's let go.
 * Either way it's drawn plainly, white with a black outline, and picked.
 */
export function PaperShapesSection({
    onAdd,
}: {
    onAdd: (shape: PaperShape) => void
}) {
    const { t } = useTranslation('draw')
    const id = useId()
    const names = usePaperShapeNames()
    return (
        <section
            aria-labelledby={`${id}-title`}
            className="flex flex-col gap-3 border-t border-line px-4 py-3"
        >
            <div>
                <h2 id={`${id}-title`} className="m-0 text-body-strong">
                    {t('drawShot.shapes.title', 'Shapes')}
                </h2>
                <p className="m-0 text-small text-text-muted">
                    {t(
                        'drawShot.shapes.hint',
                        'Click a shape or drag it onto the frame. Click it there to change its colours and outline.',
                    )}
                </p>
            </div>
            <ul className="m-0 grid list-none grid-cols-3 gap-3 p-0">
                {[...PAPER_SHAPES].reverse().map((shape) => (
                    <li key={shape}>
                        <PzazTileButton
                            draggable
                            aria-label={t(
                                'drawShot.shapes.add',
                                'Add a {{shape}}',
                                { shape: names[shape].toLowerCase() },
                            )}
                            onClick={() => onAdd(shape)}
                            onDragStart={(event) => {
                                event.dataTransfer.setData(
                                    SHAPE_DRAG_TYPE,
                                    shape,
                                )
                                event.dataTransfer.effectAllowed = 'copy'
                            }}
                            className="flex w-full cursor-grab flex-col items-center gap-1 rounded-xl border border-lilac p-3 transition-colors hover:border-purple hover:bg-paper active:cursor-grabbing"
                        >
                            <img
                                src={PICTURES[shape]}
                                alt=""
                                draggable={false}
                                className="pointer-events-none size-12 select-none"
                            />
                            <span className="text-small text-text">
                                {names[shape]}
                            </span>
                        </PzazTileButton>
                    </li>
                ))}
            </ul>
        </section>
    )
}

/**
 * The picked shape's settings, in the panel while one is picked on the
 * frame: its fill and outline colours (each with + for one of your own)
 * and the outline's thickness.
 */
export function ShapeSettings({
    shape,
    onChange,
}: {
    shape: SketchShape
    onChange: (change: Partial<SketchShape>) => void
}) {
    const { t } = useTranslation('draw')
    const id = useId()
    const swatchNames = useSwatchNames()
    const name = usePaperShapeNames()[shape.shape]
    const fills = [SHAPE_FILL, ...BRUSH_SWATCHES]
    const label = (colour: string) =>
        colour === SHAPE_FILL
            ? t('drawShot.colours.white', 'White')
            : isSwatch(colour)
              ? swatchNames[colour as (typeof BRUSH_SWATCHES)[number]]
              : t('drawShot.colours.own', 'Your colour')
    const colourRow = (
        key: 'fill' | 'outline',
        title: string,
        fixed: string[],
        fallback: string,
    ) => (
        <Row id={`${id}-${key}`} label={title}>
            <PzazColorSelector
                aria-label={title}
                colors={
                    fixed.includes(shape[key]) ? fixed : [...fixed, shape[key]]
                }
                fixedColors={fixed}
                value={shape[key]}
                onValueChange={(colour) =>
                    colour && onChange({ [key]: colour })
                }
                onAddColor={(colour) => onChange({ [key]: colour })}
                onEditColor={(colour) => onChange({ [key]: colour })}
                onDeleteColor={() => onChange({ [key]: fallback })}
                getColorLabel={label}
                addIcon="plus"
                eyedropperAriaLabel={t(
                    'drawShot.colours.add',
                    'Add your own colour',
                )}
            />
        </Row>
    )
    return (
        <section
            aria-label={t('drawShot.shapes.settings', 'Shape settings')}
            className="flex flex-col gap-4 border-t border-line px-4 py-3"
        >
            <div>
                <h2 className="m-0 text-body-strong">{name}</h2>
                <p className="m-0 text-small text-text-muted">
                    {t(
                        'drawShot.shapes.settingsHint',
                        'Drag it to move it, or its corner to size it.',
                    )}
                </p>
            </div>
            {colourRow(
                'fill',
                t('drawShot.shapes.fill', 'Fill'),
                fills,
                SHAPE_FILL,
            )}
            {colourRow(
                'outline',
                t('drawShot.shapes.outline', 'Outline'),
                [...BRUSH_SWATCHES],
                BRUSH_SWATCHES[0],
            )}
            <Row
                id={`${id}-thickness`}
                label={t('drawShot.shapes.thickness', 'Outline thickness')}
                value={t('drawShot.sizePx', '{{size}} px', {
                    size: shape.thickness,
                })}
            >
                <PzazSlider
                    aria-label={t(
                        'drawShot.shapes.thickness',
                        'Outline thickness',
                    )}
                    min={0}
                    max={MAX_THICKNESS}
                    step={1}
                    value={[shape.thickness]}
                    onValueChange={([thickness]) => onChange({ thickness })}
                    showValue={false}
                    size="small"
                />
            </Row>
        </section>
    )
}
