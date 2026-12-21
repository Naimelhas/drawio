import { useEffect, useId, useRef, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { TextAaIcon, TextBIcon } from '@phosphor-icons/react'
import {
    PzazColorSelector,
    PzazSegmentedControl,
    PzazSelect,
    PzazSlider,
    PzazTextarea,
    PzazTileButton,
} from '@/shared/ui'

import { BRUSH_SWATCHES } from '../../model/brushSettings'
import { isSwatch, Row, useSwatchNames } from './BrushSettings'
import { canvasColour } from './SketchCanvas'
import {
    LETTERING_FONTS,
    loadFonts,
    MAX_TEXT_SIZE,
    MIN_TEXT_SIZE,
    PLAIN_FONTS,
    SKETCH_FONTS,
    TEXT_COLOUR,
    TEXT_WEIGHTS,
    textFont,
    type SketchFont,
    type SketchText,
    type TextWeight,
} from './texts'

/** White, for words over a dark drawing. */
const WHITE = 'var(--white)'

/** A font's name written in itself, on a canvas once the font has loaded
 *  (the page's text styles can't take a font of their own). */
function FontSample({ font }: { font: SketchFont }) {
    const ref = useRef<HTMLCanvasElement>(null)
    useEffect(() => {
        let live = true
        const item = { font, weight: 400, size: 28 } as const
        void loadFonts([textFont(item)]).then(() => {
            const canvas = ref.current
            const ctx = live && canvas?.getContext('2d')
            if (!canvas || !ctx) return
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            ctx.font = textFont(item)
            ctx.textBaseline = 'middle'
            ctx.fillStyle = canvasColour(getComputedStyle(canvas), undefined)
            ctx.fillText(font, 4, canvas.height / 2, canvas.width - 8)
        })
        return () => {
            live = false
        }
    }, [font])
    return (
        <canvas
            ref={ref}
            aria-hidden
            width={200}
            height={48}
            className="pointer-events-none h-6 w-auto max-w-full select-none"
        />
    )
}

/**
 * Text, opened in the panel: the fonts, lettering for sound effects and
 * titles, then plain ones for notes, each written in itself. Clicked, a
 * text goes in the middle of the frame on a layer of its own, picked, to
 * type in.
 */
export function TextSection({ onAdd }: { onAdd: (font: SketchFont) => void }) {
    const { t } = useTranslation('draw')
    const id = useId()
    const groups = [
        {
            key: 'lettering',
            name: t('drawShot.text.lettering', 'Lettering'),
            fonts: LETTERING_FONTS,
        },
        {
            key: 'plain',
            name: t('drawShot.text.plain', 'Plain'),
            fonts: PLAIN_FONTS,
        },
    ]
    return (
        <section
            aria-labelledby={`${id}-title`}
            className="flex flex-col gap-3 border-t border-line px-4 py-3"
        >
            <div>
                <h2 id={`${id}-title`} className="m-0 text-body-strong">
                    {t('drawShot.text.title', 'Text')}
                </h2>
                <p className="m-0 text-small text-text-muted">
                    {t(
                        'drawShot.text.hint',
                        'Click a font to add a text to the frame, on its own layer. Double-click it there to type on the frame.',
                    )}
                </p>
            </div>
            {groups.map((group) => (
                <div key={group.key} className="flex flex-col gap-2">
                    <h3
                        id={`${id}-${group.key}`}
                        className="m-0 text-small text-text-muted"
                    >
                        {group.name}
                    </h3>
                    <ul
                        aria-labelledby={`${id}-${group.key}`}
                        className="m-0 grid list-none grid-cols-2 gap-2 p-0"
                    >
                        {group.fonts.map((font) => (
                            <li key={font}>
                                <PzazTileButton
                                    aria-label={t(
                                        'drawShot.text.add',
                                        'Add a text in {{font}}',
                                        { font },
                                    )}
                                    onClick={() => onAdd(font)}
                                    className="flex w-full items-center rounded-xl border border-lilac px-3 py-2 transition-colors hover:border-purple hover:bg-paper"
                                >
                                    <FontSample font={font} />
                                </PzazTileButton>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </section>
    )
}

/**
 * The picked text's settings, in the panel while one is picked on the
 * frame: its words, font, size, weight and colour (with + for one of your
 * own). Typing, or sliding the size, is undone in one go. The words are
 * the text's own, so typing on the frame (`FrameWords` in
 * `SketchCanvas.tsx`) shows here as it happens, and the other way round.
 */
export function TextSettings({
    text,
    focus = false,
    onChange,
}: {
    text: SketchText
    /** Just added: the words focused and selected, to type over. */
    focus?: boolean
    onChange: (
        change: Partial<SketchText>,
        options: { record: boolean },
    ) => void
}) {
    const { t } = useTranslation('draw')
    const id = useId()
    const swatchNames = useSwatchNames()
    const wordsRef = useRef<HTMLTextAreaElement>(null)
    // The control being typed in or slid: its changes after the first are
    // undone with it.
    const editing = useRef<'text' | 'size' | null>(null)
    const change = (patch: Partial<SketchText>, from?: 'text' | 'size') => {
        onChange(patch, { record: !from || editing.current !== from })
        editing.current = from ?? null
    }
    useEffect(() => {
        if (!focus) return
        wordsRef.current?.focus()
        wordsRef.current?.select()
    }, [focus])
    const colours = [...BRUSH_SWATCHES, WHITE]
    const colourLabel = (colour: string) =>
        colour === WHITE
            ? t('drawShot.colours.white', 'White')
            : isSwatch(colour)
              ? swatchNames[colour as (typeof BRUSH_SWATCHES)[number]]
              : t('drawShot.colours.own', 'Your colour')
    const weightLabels: Record<TextWeight, string> = {
        400: t('drawShot.text.regular', 'Regular'),
        700: t('drawShot.text.bold', 'Bold'),
    }
    const weightIcons: Record<TextWeight, ReactNode> = {
        400: <TextAaIcon aria-hidden />,
        700: <TextBIcon aria-hidden />,
    }
    return (
        <section
            aria-label={t('drawShot.text.settings', 'Text settings')}
            className="flex flex-col gap-4 border-t border-line px-4 py-3"
        >
            <div>
                <h2 className="m-0 text-body-strong">
                    {t('drawShot.text.title', 'Text')}
                </h2>
                <p className="m-0 text-small text-text-muted">
                    {t(
                        'drawShot.text.typeHint',
                        'Type here or right on the frame (double-click the text there). Drag it to move it, or its corner to size it.',
                    )}
                </p>
            </div>
            <Row id={`${id}-words`} label={t('drawShot.text.words', 'Words')}>
                <PzazTextarea
                    ref={wordsRef}
                    aria-labelledby={`${id}-words`}
                    rows={2}
                    value={text.text}
                    className="w-full"
                    onChange={(event) =>
                        change({ text: event.target.value }, 'text')
                    }
                    onBlur={() => {
                        editing.current = null
                    }}
                />
            </Row>
            <Row id={`${id}-font`} label={t('drawShot.text.font', 'Font')}>
                <PzazSelect
                    value={text.font}
                    onValueChange={(value) => {
                        const font = SKETCH_FONTS.find((each) => each === value)
                        if (font) change({ font })
                    }}
                >
                    <PzazSelect.Trigger aria-labelledby={`${id}-font`}>
                        <PzazSelect.Value />
                    </PzazSelect.Trigger>
                    <PzazSelect.Content>
                        <PzazSelect.Group>
                            <PzazSelect.Label>
                                {t('drawShot.text.lettering', 'Lettering')}
                            </PzazSelect.Label>
                            {LETTERING_FONTS.map((font) => (
                                <PzazSelect.Item key={font} value={font}>
                                    {font}
                                </PzazSelect.Item>
                            ))}
                        </PzazSelect.Group>
                        <PzazSelect.Group>
                            <PzazSelect.Label>
                                {t('drawShot.text.plain', 'Plain')}
                            </PzazSelect.Label>
                            {PLAIN_FONTS.map((font) => (
                                <PzazSelect.Item key={font} value={font}>
                                    {font}
                                </PzazSelect.Item>
                            ))}
                        </PzazSelect.Group>
                    </PzazSelect.Content>
                </PzazSelect>
            </Row>
            <Row
                id={`${id}-size`}
                label={t('drawShot.text.size', 'Size')}
                value={t('drawShot.sizePx', '{{size}} px', {
                    size: text.size,
                })}
            >
                <PzazSlider
                    aria-label={t('drawShot.text.size', 'Size')}
                    min={MIN_TEXT_SIZE}
                    max={MAX_TEXT_SIZE}
                    step={1}
                    value={[text.size]}
                    onValueChange={([size]) => change({ size }, 'size')}
                    onValueCommit={() => {
                        editing.current = null
                    }}
                    showValue={false}
                    size="small"
                />
            </Row>
            <Row
                id={`${id}-weight`}
                label={t('drawShot.text.weight', 'Weight')}
            >
                <PzazSegmentedControl
                    aria-label={t('drawShot.text.weight', 'Weight')}
                    value={String(text.weight)}
                    onValueChange={(value) => {
                        const weight = TEXT_WEIGHTS.find(
                            (each) => String(each) === value,
                        )
                        if (weight) change({ weight })
                    }}
                    textSize="small"
                    fullWidth
                    showAllLabels
                    options={TEXT_WEIGHTS.map((weight) => ({
                        value: String(weight),
                        label: weightLabels[weight],
                        icon: weightIcons[weight],
                    }))}
                />
            </Row>
            <Row
                id={`${id}-colour`}
                label={t('drawShot.text.colour', 'Colour')}
            >
                <PzazColorSelector
                    aria-label={t('drawShot.text.colour', 'Colour')}
                    colors={
                        colours.includes(text.colour)
                            ? colours
                            : [...colours, text.colour]
                    }
                    fixedColors={colours}
                    value={text.colour}
                    onValueChange={(colour) => colour && change({ colour })}
                    onAddColor={(colour) => change({ colour })}
                    onEditColor={(colour) => change({ colour })}
                    onDeleteColor={() => change({ colour: TEXT_COLOUR })}
                    getColorLabel={colourLabel}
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
