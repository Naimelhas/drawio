import { useId, useRef, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import {
    FlipHorizontalIcon,
    FrameCornersIcon,
    GridNineIcon,
    ImageIcon,
    PerspectiveIcon,
    ShapesIcon,
    TextTIcon,
    XIcon,
} from '@phosphor-icons/react'
import {
    PzazCheckboxCard,
    PzazIconButton,
    PzazSlideOverButton,
    PzazTileButton,
    PZAZ_SLIDE_OVER,
    usePzazSlideOver,
} from '@/shared/ui'
import { SCROLL_FADE_MASK } from '@/shared/lib/scroll-fade'
import { cn } from '@/shared/lib/utils'

import {
    SKETCH_GUIDE_NAMES,
    useSketchGuides,
    type SketchGuides,
} from '../../model/sketchGuides'
import { LayersPanel } from '../LayersPanel'
import {
    DrawingGuidesIcon,
    FanningShapesIcon,
    PaintingBrushIcon,
    PinnedPictureIcon,
    TypingTextIcon,
} from './DrawOptionIcons'
import type { SketchLayer } from './brushes'

/**
 * The drawing's panel, on the right: the drawing's layers folded into a
 * Layers row, closed at first (add, show or hide, lock, rename, drag to
 * reorder, opacity, clear, delete).
 * `title` on top, then the Options (Brush, Shapes, Text, Guides, Reference: tiles, each
 * opening in a second panel beside this one, `OptionPanel`; the Options
 * tab's list, `settings`, in their place while it's open), then
 * Layers, right above `actions` at the very bottom.
 */
export function DrawShotPanel({
    layers,
    current,
    onSelect,
    onPatch,
    onAdd,
    onMoveTo,
    onClear,
    onDelete,
    title,
    option,
    onOption,
    brushName,
    brushSettings,
    actions,
    reference,
    paperShapes,
    shapeSettings,
    selectionSettings,
    texts,
    textSettings,
    settings,
}: {
    layers: SketchLayer[]
    current: number
    onSelect: (index: number) => void
    onPatch: (
        index: number,
        patch: Partial<SketchLayer>,
        options?: { record?: boolean },
    ) => void
    onAdd: () => void
    onMoveTo: (from: number, to: number) => void
    onClear: () => void
    onDelete: () => void
    /** At the top: Back and the screen's title. */
    title?: ReactNode
    /** The option open in the panel; none: the Options' tiles. */
    option: DrawOption | null
    onOption: (option: DrawOption | null) => void
    /** The brush in use, on the Brush tile. */
    brushName: string
    /** Brush, opened: the brush in use's settings. */
    brushSettings: ReactNode
    /** At the very bottom, under Layers: what's saving. */
    actions?: ReactNode
    /** Reference, opened. */
    reference: ReactNode
    /** Paper shapes, opened: the shapes to put on the frame. */
    paperShapes: ReactNode
    /** The shape picked on the frame's settings, open as the `shape`
     *  option (which has no tile). */
    shapeSettings?: ReactNode
    /** The lines picked on the frame's settings, open as the `lines`
     *  option (which has no tile). */
    selectionSettings?: ReactNode
    /** Text, opened: the fonts to put a text on the frame in. */
    texts: ReactNode
    /** The text picked on the frame's settings, open as the
     *  `text-settings` option (which has no tile). */
    textSettings?: ReactNode
    /** The Options tab open: its list, in the tiles' place. */
    settings?: ReactNode
}) {
    const { t } = useTranslation('draw')
    const showsReference = useSketchGuides((state) => state.guides.reference)
    const drawOptions: DrawOptionItem[] = [
        {
            id: 'brush',
            icon: <PaintingBrushIcon />,
            name: t('drawShot.options.brush', 'Brush'),
            hint: t(
                'drawShot.options.brushHint',
                '{{brush}}: size, colour and how it draws',
                { brush: brushName },
            ),
            content: brushSettings,
        },
        {
            id: 'shapes',
            icon: <FanningShapesIcon />,
            name: t('drawShot.shapes.title', 'Shapes'),
            hint: t(
                'drawShot.options.shapesHint',
                'Circle, square, triangle and more, cut from paper',
            ),
            content: paperShapes,
        },
        {
            id: 'text',
            icon: <TypingTextIcon />,
            name: t('drawShot.text.title', 'Text'),
            hint: t(
                'drawShot.options.textHint',
                'Lettering and plain fonts, each text on its own layer',
            ),
            content: texts,
        },
        {
            id: 'guides',
            icon: <DrawingGuidesIcon />,
            name: t('drawShot.guides.title', 'Guides'),
            hint: t(
                'drawShot.options.guidesHint',
                'Thirds, safe frame, perspective and more',
            ),
            content: <Guides />,
        },
        {
            id: 'reference',
            icon: <PinnedPictureIcon />,
            name: t('drawShot.reference.title', 'Reference'),
            hint: t(
                'drawShot.options.referenceHint',
                'A picture beside the frame',
            ),
            content: reference,
            // Off in Guides: no tile until it's added back.
            tile: showsReference,
        },
        {
            id: 'shape',
            icon: <ShapesIcon />,
            name: t('drawShot.shapes.settings', 'Shape settings'),
            hint: '',
            content: shapeSettings,
            tile: false,
        },
        {
            id: 'lines',
            icon: <ShapesIcon />,
            name: t('drawShot.selection.title', 'Picked lines'),
            hint: '',
            content: selectionSettings,
            tile: false,
        },
        {
            id: 'text-settings',
            icon: <TextTIcon />,
            name: t('drawShot.text.settings', 'Text settings'),
            hint: '',
            content: textSettings,
            tile: false,
        },
    ]
    const opened = drawOptions.find((each) => each.id === option)
    const besideRef = useRef<HTMLDivElement>(null)
    return (
        // The option's panel floats left of this one, its edge just over it.
        <div ref={besideRef} className="relative flex h-full shrink-0">
            {opened && (
                <OptionPanel
                    name={opened.name}
                    // The main panel's card, which it slides over.
                    under={() =>
                        besideRef.current
                            ?.querySelector('aside > div')
                            ?.getBoundingClientRect()
                    }
                    onClose={() => onOption(null)}
                >
                    {opened.content}
                </OptionPanel>
            )}
            <LayersPanel
                layers={layers}
                current={current}
                onSelect={onSelect}
                onPatch={onPatch}
                onAdd={onAdd}
                onMoveTo={onMoveTo}
                onClear={onClear}
                onDelete={onDelete}
                canDelete={layers.length > 1}
                foldable
                footer={actions}
            >
                {title}
                {settings ?? (
                    <DrawOptions
                        open={option}
                        onOpen={onOption}
                        options={drawOptions}
                    />
                )}
            </LayersPanel>
        </div>
    )
}

export type DrawOption =
    | 'brush'
    | 'guides'
    | 'reference'
    | 'shapes'
    | 'shape'
    | 'lines'
    | 'text'
    | 'text-settings'

type DrawOptionItem = {
    id: DrawOption
    icon: ReactNode
    name: string
    hint: string
    content: ReactNode
    /** false: opened only from elsewhere, not a tile (for now). */
    tile?: boolean
}

/**
 * The option open, in a second panel left of the main one, as the
 * composite's settings open beside the shot panel (`SidePanel`): white,
 * floating over the frame, as tall as the main panel's card and level with
 * it, its right edge just over that card's. At its top right, the button
 * that slides it over the main panel and back, and its X; Escape or its
 * tile clicked again closes it too. Another option takes its place.
 */
function OptionPanel({
    name,
    under,
    onClose,
    children,
}: {
    name: string
    /** The main panel's card, measured to slide over it. */
    under: () => DOMRect | undefined
    onClose: () => void
    children: ReactNode
}) {
    const { t } = useTranslation('draw')
    const slide = usePzazSlideOver(name, under)
    return (
        <section
            aria-label={t('drawShot.options.panel', '{{name}} panel', { name })}
            data-testid="draw-option-panel"
            {...slide.panelProps}
            style={slide.style}
            className={cn(
                'absolute top-2 right-full bottom-2 z-20 -mr-3 flex w-96 flex-col overflow-hidden rounded-2xl bg-white shadow-menu',
                'motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-right-8 motion-safe:duration-300 motion-safe:ease-out',
                PZAZ_SLIDE_OVER,
            )}
        >
            {/* At the top right, above what it holds. */}
            <div className="absolute top-2 right-2 z-10 flex items-center gap-1">
                <PzazSlideOverButton slide={slide} />
                <PzazIconButton
                    size="small"
                    label={t('drawShot.options.close', 'Close {{name}}', {
                        name,
                    })}
                    onClick={onClose}
                >
                    <XIcon />
                </PzazIconButton>
            </div>
            {/* What it holds scrolls, starting under the buttons (on
                request: they covered Reference's Change and Remove), its
                own title first (no line over it at the top). */}
            <div
                className={cn(
                    'flex min-h-0 flex-1 flex-col overflow-y-auto pt-10 *:first:border-t-0',
                    SCROLL_FADE_MASK,
                )}
            >
                {children}
            </div>
        </section>
    )
}

/**
 * The panel's Options, as the shot panel's (`ShotOptionTiles`): a tile each,
 * its icon, name and hint, one under another, always there; clicked, the
 * option opens in a panel of its own beside this one (`OptionPanel`), its
 * tile marked as picked; clicked again, it closes.
 */
function DrawOptions({
    open,
    onOpen,
    options,
}: {
    open: DrawOption | null
    onOpen: (option: DrawOption | null) => void
    options: DrawOptionItem[]
}) {
    const { t } = useTranslation('draw')
    const id = useId()
    const label = t('drawShot.options.title', 'Options')
    return (
        <section aria-label={label} className="flex flex-col gap-3 px-4 py-3">
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {options
                    .filter((option) => option.tile !== false)
                    .map((option) => (
                        <li
                            key={option.id}
                            className="motion-safe:transition-[translate] motion-safe:hover:-translate-y-0.5"
                        >
                            <PzazTileButton
                                aria-label={option.name}
                                aria-describedby={`${id}-${option.id}`}
                                aria-pressed={open === option.id}
                                onClick={() =>
                                    onOpen(
                                        open === option.id ? null : option.id,
                                    )
                                }
                                className={cn(
                                    'group flex w-full flex-col gap-2 rounded-xl border p-4 text-left transition-colors hover:border-purple hover:bg-paper',
                                    open === option.id
                                        ? 'border-purple bg-paper'
                                        : 'border-lilac',
                                )}
                            >
                                <span
                                    aria-hidden
                                    className="w-fit text-purple [&>svg]:size-6"
                                >
                                    {option.icon}
                                </span>
                                <span className="text-body-strong">
                                    {option.name}
                                </span>
                                <span
                                    id={`${id}-${option.id}`}
                                    className="text-small text-text-muted"
                                >
                                    {option.hint}
                                </span>
                            </PzazTileButton>
                        </li>
                    ))}
            </ul>
        </section>
    )
}

/**
 * Guides, opened in the panel: the guides as selection cards with
 * checkboxes, two or three a row (as the panel's width allows), any number
 * ticked, kept on this device.
 */
function Guides() {
    const { t } = useTranslation('draw')
    const id = useId()
    const guides = useSketchGuides((state) => state.guides)
    const toggle = useSketchGuides((state) => state.toggle)
    const labels: Record<keyof SketchGuides, string> = {
        thirds: t('drawShot.guides.thirds', 'Rule of thirds'),
        safe: t('drawShot.guides.safe', 'Safe frame'),
        perspective: t('drawShot.guides.perspective', 'Perspective grid'),
        mirror: t('drawShot.guides.mirror', 'Mirror the drawing'),
        reference: t('drawShot.guides.reference', 'Image reference'),
    }
    const icons: Record<keyof SketchGuides, ReactNode> = {
        thirds: <GridNineIcon aria-hidden />,
        safe: <FrameCornersIcon aria-hidden />,
        perspective: <PerspectiveIcon aria-hidden />,
        mirror: <FlipHorizontalIcon aria-hidden />,
        reference: <ImageIcon aria-hidden />,
    }
    return (
        <section
            aria-labelledby={`${id}-title`}
            className="@container flex flex-col gap-3 border-t border-line px-4 py-3"
        >
            <h2 id={`${id}-title`} className="m-0 text-body-strong">
                {t('drawShot.guides.title', 'Guides')}
            </h2>
            <div
                role="group"
                aria-labelledby={`${id}-title`}
                className="grid grid-cols-2 gap-2 @sm:grid-cols-3"
            >
                {SKETCH_GUIDE_NAMES.map((name) => (
                    <PzazCheckboxCard
                        key={name}
                        icon={icons[name]}
                        label={labels[name]}
                        checked={guides[name]}
                        onCheckedChange={(on) => toggle(name, on)}
                    />
                ))}
            </div>
        </section>
    )
}
