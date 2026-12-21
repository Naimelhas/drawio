import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
    ArrowClockwiseIcon,
    ArrowCounterClockwiseIcon,
    ArrowsOutCardinalIcon,
    CursorIcon,
    DownloadSimpleIcon,
    HandIcon,
    MagnifyingGlassMinusIcon,
    MagnifyingGlassPlusIcon,
    SidebarSimpleIcon,
    SlidersHorizontalIcon,
} from '@phosphor-icons/react'
import { useShotSketchQuery } from '@/entities/shot-drawing'
import {
    PzazButton,
    PzazCardTab,
    PzazIconButton,
    PzazToolbarDivider,
} from '@/shared/ui'

import {
    useBrushSettings,
    useKeptBrushSettings,
} from '../../model/brushSettings'
import { useSketchGuides } from '../../model/sketchGuides'
import { useHistory } from '../../model/useHistory'
import { useSketchSave, type SketchSaveState } from '../../model/useSketchSave'
import {
    newLayer,
    readSketch,
    SKETCH_HEIGHT,
    SKETCH_WIDTH,
    type BrushId,
    type FramePoint,
    type Sketch,
    type SketchLayer,
    type SketchReference,
    type SketchStroke,
} from './brushes'
import { BRUSH_ORDER, BrushRow, useBrushNames } from './BrushRow'
import { BrushSettings, SelectionSettings } from './BrushSettings'
import { ReferenceCard, ReferenceSection } from './DrawShotExtras'
import { DrawShotOptions } from './DrawShotOptions'
import { DrawShotPanel, type DrawOption } from './DrawShotPanel'
import { PaperShapesSection, ShapeSettings } from './PaperShapes'
import { movedShape, newShape, type PaperShape } from './shapes'
import { SketchCanvas, type FrameItem, type SketchTool } from './SketchCanvas'
import { movedStrokes } from './selection'
import { sketchPicture } from './sketchPicture'
import { TextSection, TextSettings } from './SketchTexts'
import { isText, newText, type SketchFont } from './texts'
import {
    MAX_ZOOM,
    MIN_ZOOM,
    START_VIEW,
    TURN_STEP,
    ZOOM_STEP,
    turned,
    zoomedAt,
    type SketchView,
} from './view'
import { DrawShotSkeleton } from './DrawShotSkeleton'

type DrawShotScreenProps = {
    projectId: string
    shotId: string
}

/**
 * The drawing screen, the whole window: the drawing on the widescreen frame,
 * the seven brushes in a row along the bottom with undo and redo (the one in
 * use, clicked again, opens its settings beside the panel), then Pick a
 * colour and the brush's size; its layers, Shapes, Text, the guides and the
 * reference on the right. It saves by itself as it's drawn.
 */
export function DrawShotScreen({ projectId, shotId }: DrawShotScreenProps) {
    const { t } = useTranslation('draw')
    const sketch = useShotSketchQuery(projectId, shotId)
    // Opening: the screen's shape, as while its code loads (on request).
    if (!sketch.data && !sketch.isError) return <DrawShotSkeleton />
    return (
        <section
            aria-label={t('drawShot.title', 'Drawio')}
            // The whole window: Drawio is the drawing screen alone.
            className="absolute inset-0 z-50 flex flex-col bg-paper"
        >
            {sketch.data ? (
                <SketchEditor
                    projectId={projectId}
                    shotId={shotId}
                    openedVersion={sketch.data.version}
                    initial={readSketch(
                        sketch.data.sketch,
                        t('drawShot.layers.name', 'Layer {{n}}', { n: 1 }),
                    )}
                />
            ) : (
                <p role="alert" className="m-auto text-body text-text-muted">
                    {t(
                        'drawShot.notOpened',
                        'The drawing couldn’t be opened. Reload the page to try again.',
                    )}
                </p>
            )}
        </section>
    )
}

/** The top of the panel on the right: the screen's title, and at its right
 *  end Download (the drawing as a PNG picture) and the Options tab:
 *  pressed, the Options list shows in the tiles' place; pressed again, the
 *  tiles. */
function PanelTitle({
    options,
    onOptions,
    downloading,
    onDownload,
}: {
    options: boolean
    onOptions: () => void
    downloading: boolean
    onDownload: () => void
}) {
    const { t } = useTranslation('draw')
    return (
        <div className="flex shrink-0 items-center gap-2 px-4 pt-2">
            <h1 className="m-0 text-body-strong">
                {t('drawShot.title', 'Drawio')}
            </h1>
            <PzazButton
                variant="outlined"
                size="medium"
                disabled={downloading}
                onClick={onDownload}
                className="ml-auto"
            >
                <DownloadSimpleIcon aria-hidden />
                {t('drawShot.download', 'Download')}
            </PzazButton>
            <PzazCardTab
                icon={<SlidersHorizontalIcon />}
                label={t('drawShot.settings.title', 'Options')}
                size="small"
                isActive={options}
                onClick={onOptions}
            />
        </div>
    )
}

/** The very bottom of the panel on the right: what's saving or went
 *  wrong. */
function SaveNote({ state }: { state: SketchSaveState }) {
    const { t } = useTranslation('draw')
    if (state.kind === 'saved') return null
    const note = {
        saving: t('drawShot.saving', 'Saving…'),
        failed: t(
            'drawShot.saveFailed',
            'Not saved yet. It saves again with your next line.',
        ),
        savedMeanwhile:
            state.kind === 'savedMeanwhile' && state.by
                ? t(
                      'drawShot.savedMeanwhileBy',
                      '{{name}} saved this sketch meanwhile. Yours isn’t saved: open it again to carry on.',
                      { name: state.by },
                  )
                : t(
                      'drawShot.savedMeanwhile',
                      'Someone else saved this sketch meanwhile. Yours isn’t saved: open it again to carry on.',
                  ),
    }[state.kind]
    return (
        <p
            role={state.kind === 'saving' ? 'status' : 'alert'}
            className={
                state.kind === 'saving'
                    ? 'text-small text-text-muted'
                    : 'text-small text-error'
            }
        >
            {note}
        </p>
    )
}

function SketchEditor({
    projectId,
    shotId,
    openedVersion,
    initial,
}: {
    projectId: string
    shotId: string
    openedVersion: number
    initial: Sketch
}) {
    const { t } = useTranslation('draw')
    const history = useHistory<Sketch>(() => initial)
    const [brush, setBrush] = useState<BrushId>('fineliner')
    const { settings, change } = useBrushSettings(brush)
    const brushNames = useBrushNames()
    const keepSettings = useKeptBrushSettings((state) => state.change)
    const [tool, setTool] = useState<SketchTool>('brush')
    // The option open in the panel on the right (none: the Options).
    const [option, setOption] = useState<DrawOption | null>(null)
    // A brush picked draws, its settings opened in the panel on the right;
    // with another tool on, it goes back to drawing.
    const pickBrush = (picked: BrushId) => {
        setTool('brush')
        setBrush(picked)
        setOption('brush')
    }
    const saving = useSketchSave(projectId, shotId, openedVersion)
    const { layers } = history.present
    // The layer drawn on, followed by its id through moves and undos; the
    // top one when it's gone.
    const [currentId, setCurrentId] = useState(() => initial.layers.at(-1)?.id)
    const found = layers.findIndex((each) => each.id === currentId)
    const current = found >= 0 ? found : layers.length - 1
    const layer = layers[current]
    const canDraw = layer.visible && !layer.locked
    const changeLayers = (
        edit: (layers: SketchLayer[]) => SketchLayer[],
        options?: { record?: boolean },
    ) =>
        history.commit(
            (sketch) => ({ ...sketch, layers: edit(sketch.layers) }),
            options,
        )
    const addLayer = () => {
        const added = newLayer(
            t('drawShot.layers.name', 'Layer {{n}}', { n: layers.length + 1 }),
        )
        // Above the one drawn on, and drawn on next.
        changeLayers((all) => all.toSpliced(current + 1, 0, added))
        setCurrentId(added.id)
    }
    // The lines picked with the cursor: the current
    // layer's only.
    const [selection, setSelection] = useState<{
        layerId: string
        ids: string[]
    } | null>(null)
    const selected =
        tool === 'pointer' && selection?.layerId === layer.id
            ? selection.ids.filter((id) =>
                  layer.strokes.some((stroke) => stroke.id === id),
              )
            : []
    const pickedStrokes = layer.strokes.filter((stroke) =>
        selected.includes(stroke.id),
    )
    // The picked lines' colour, when they share one (the eraser's left out).
    const pickedColours = new Set(
        pickedStrokes
            .filter((stroke) => stroke.brush !== 'bevel-eraser')
            // A line without a colour is drawn in ink (see canvasColour).
            .map((stroke) => stroke.colour ?? 'var(--ink)'),
    )
    const pickedColour =
        pickedColours.size === 1 ? [...pickedColours][0] : undefined
    const changeSelected = (
        changed: SketchStroke[],
        options?: { record?: boolean },
    ) => {
        const byId = new Map(changed.map((stroke) => [stroke.id, stroke]))
        changeLayers(
            (all) =>
                all.map((each) =>
                    each.id === layer.id
                        ? {
                              ...each,
                              strokes: each.strokes.map(
                                  (stroke) => byId.get(stroke.id) ?? stroke,
                              ),
                          }
                        : each,
                ),
            options,
        )
    }
    const deleteSelected = () => {
        if (!selected.length) return
        changeLayers((all) =>
            all.map((each) =>
                each.id === layer.id
                    ? {
                          ...each,
                          strokes: each.strokes.filter(
                              (stroke) => !selected.includes(stroke.id),
                          ),
                      }
                    : each,
            ),
        )
        setSelection(null)
    }
    // The shape or text picked with the cursor, its settings open in the
    // panel: the current layer's only.
    const [shapePick, setShapePick] = useState<{
        layerId: string
        id: string
    } | null>(null)
    const pickedItem: FrameItem | null =
        tool === 'pointer' && shapePick?.layerId === layer.id
            ? (layer.shapes?.find((item) => item.id === shapePick.id) ??
              layer.texts?.find((item) => item.id === shapePick.id) ??
              null)
            : null
    const pickedShape = pickedItem && !isText(pickedItem) ? pickedItem : null
    const pickedText = pickedItem && isText(pickedItem) ? pickedItem : null
    const pickShape = (id: string | null) => {
        setShapePick(id ? { layerId: layer.id, id } : null)
        if (id) setOption('shape')
        else if (option === 'shape' || option === 'text-settings')
            setOption(null)
    }
    // The text just added: its words selected, to type over.
    const [freshText, setFreshText] = useState<string | null>(null)
    // A text, picked on its own layer, which is drawn on next.
    const pickText = (layerId: string, id: string) => {
        setFreshText(null)
        setCurrentId(layerId)
        setShapePick({ layerId, id })
        setOption('text-settings')
    }
    // A paper shape put on the frame (in the middle, or where it's let go):
    // picked with the cursor, its settings open.
    const addShape = (
        kind: PaperShape,
        at: FramePoint = [SKETCH_WIDTH / 2, SKETCH_HEIGHT / 2],
    ) => {
        if (!canDraw) return
        const added = newShape(kind, at)
        changeLayers((all) =>
            all.map((each) =>
                each.id === layer.id
                    ? { ...each, shapes: [...(each.shapes ?? []), added] }
                    : each,
            ),
        )
        setTool('pointer')
        setSelection(null)
        pickShape(added.id)
    }
    // A text in `font`, in the middle of the frame, on a new layer of its
    // own above the current one: picked, its settings open to type in.
    const addText = (font: SketchFont) => {
        const added = newText(
            font,
            t('drawShot.text.placeholder', 'Your text'),
            [SKETCH_WIDTH / 2, SKETCH_HEIGHT / 2],
        )
        const own = {
            ...newLayer(
                t('drawShot.text.layerName', 'Text {{n}}', {
                    n: layers.filter((each) => each.texts?.length).length + 1,
                }),
            ),
            texts: [added],
        }
        changeLayers((all) => all.toSpliced(current + 1, 0, own))
        setTool('pointer')
        setSelection(null)
        pickText(own.id, added.id)
        setFreshText(added.id)
    }
    // A shape or text changed, on whichever layer has it.
    const changeShape = (changed: FrameItem, options?: { record?: boolean }) =>
        changeLayers(
            (all) =>
                all.map((each) =>
                    isText(changed)
                        ? each.texts?.some((item) => item.id === changed.id)
                            ? {
                                  ...each,
                                  texts: each.texts.map((item) =>
                                      item.id === changed.id ? changed : item,
                                  ),
                              }
                            : each
                        : each.shapes?.some((item) => item.id === changed.id)
                          ? {
                                ...each,
                                shapes: each.shapes.map((item) =>
                                    item.id === changed.id ? changed : item,
                                ),
                            }
                          : each,
                ),
            options,
        )
    const deleteShape = () => {
        if (!pickedItem) return
        changeLayers((all) =>
            all.map((each) =>
                each.id === layer.id
                    ? {
                          ...each,
                          shapes: each.shapes?.filter(
                              (item) => item.id !== pickedItem.id,
                          ),
                          texts: each.texts?.filter(
                              (item) => item.id !== pickedItem.id,
                          ),
                      }
                    : each,
            ),
        )
        pickShape(null)
    }
    const pickTool = (next: SketchTool) => {
        setTool(next)
        setSelection(null)
        if (next !== 'pointer') pickShape(null)
        // No brush with the cursor or Move the layer: its settings close.
        if (next !== 'brush' && next !== 'picker' && option === 'brush')
            setOption(null)
    }
    // A colour picked from the drawing goes to the brush in use (the
    // fineliner's, for the eraser, which has none), then back to drawing.
    const pickColour = (colour: string | null) => {
        if (!colour) return
        const to = brush === 'bevel-eraser' ? 'fineliner' : brush
        keepSettings(to, { colour })
        setBrush(to)
        setTool('brush')
    }
    const changeReference = (reference: SketchReference) =>
        history.commit((sketch) => ({ ...sketch, reference }))

    const deleteLayer = () => {
        if (layers.length < 2) return
        setCurrentId((layers[current - 1] ?? layers[current + 1]).id)
        changeLayers((all) => all.toSpliced(current, 1))
    }

    // Guides are kept on this device; the view only while drawing.
    const guides = useSketchGuides((state) => state.guides)
    const [view, setView] = useState<SketchView>(START_VIEW)
    const seen = { ...view, mirror: guides.mirror }
    const [hand, setHand] = useState(false)
    const [spaceHeld, setSpaceHeld] = useState(false)
    const zoomBy = (factor: number) =>
        setView((v) => zoomedAt(v, factor, [0, 0]))
    const turnBy = (by: number) =>
        setView((v) => ({ ...v, turn: turned(v.turn, by) }))
    // The panel's Options tab, in the tiles' place; an option opening (a
    // brush picked, a shape) brings the tiles back. Hidden, the panel comes
    // back from its button at the top right, as the shot page's.
    const [showOptions, setShowOptions] = useState(false)
    if (showOptions && option) setShowOptions(false)
    const [panelShown, setPanelShown] = useState(true)
    const [downloading, setDownloading] = useState(false)
    const [downloadFailed, setDownloadFailed] = useState(false)
    // The drawing as a PNG picture (the shown layers on white), saved to
    // the computer under the day's date.
    const download = async () => {
        if (downloading) return
        setDownloading(true)
        setDownloadFailed(false)
        try {
            const picture = await sketchPicture(history.present)
            const url = URL.createObjectURL(picture)
            const link = document.createElement('a')
            link.href = url
            link.download = pictureFileName(new Date())
            link.click()
            // Let go of it once the browser has started the download.
            setTimeout(() => URL.revokeObjectURL(url), 1000)
        } catch {
            setDownloadFailed(true)
        } finally {
            setDownloading(false)
        }
    }

    // What's shown is what's saved: a new line, an undo or a redo. The
    // browser's storage is kept in step outside React.
    const shown = history.present
    const lastSaved = useRef(shown)
    useEffect(() => {
        if (shown === lastSaved.current) return
        lastSaved.current = shown
        saving.save(shown)
    }, [shown, saving])
    const { undo, redo } = history

    // Keys 1 to 7 pick a brush; Ctrl or ⌘ Z undoes, with Shift redoes;
    // space held moves the view, R turns it (Shift R back), + and - zoom,
    // 0 puts it back; I picks a colour, M moves the layer, V is
    // the cursor; Escape lets go of the picked lines or the tool, closes
    // the option open in the panel.
    const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
        // Nothing focused: the window's own.
        const target = event.target instanceof Element ? event.target : null
        if (target?.closest('input, textarea, [contenteditable="true"]')) return
        if (event.key === ' ') {
            // A focused button takes its own space.
            if (target?.closest('button, [role="button"]')) return
            event.preventDefault()
            setSpaceHeld(true)
            return
        }
        const mod = event.metaKey || event.ctrlKey
        if (mod && event.key.toLowerCase() === 'z') {
            event.preventDefault()
            if (event.shiftKey) history.redo()
            else history.undo()
            return
        }
        if (mod || event.altKey) return
        const picked = BRUSH_ORDER[Number(event.key) - 1]
        // The picked lines: Delete or Backspace deletes them, the arrows
        // move them (further with Shift), unless a control has the key.
        const onControl = target?.closest(
            'button, [role="button"], [role="slider"], [role="radio"], [role="checkbox"]',
        )
        const step = event.shiftKey ? 50 : 10
        const arrows: Record<string, [number, number]> = {
            ArrowLeft: [-step, 0],
            ArrowRight: [step, 0],
            ArrowUp: [0, -step],
            ArrowDown: [0, step],
        }
        const arrow = arrows[event.key] as [number, number] | undefined
        if (pickedItem && !onControl) {
            if (event.key === 'Delete' || event.key === 'Backspace') {
                event.preventDefault()
                deleteShape()
                return
            }
            if (arrow) {
                event.preventDefault()
                changeShape(movedShape(pickedItem, arrow[0], arrow[1]))
                return
            }
        }
        if (selected.length && !onControl) {
            if (event.key === 'Delete' || event.key === 'Backspace') {
                event.preventDefault()
                deleteSelected()
                return
            }
            if (arrow) {
                event.preventDefault()
                changeSelected(
                    movedStrokes(
                        layer.strokes.filter((stroke) =>
                            selected.includes(stroke.id),
                        ),
                        arrow[0],
                        arrow[1],
                    ),
                )
                return
            }
        }
        if (event.key.toLowerCase() === 'i')
            pickTool(tool === 'picker' ? 'brush' : 'picker')
        else if (event.key.toLowerCase() === 'm')
            pickTool(tool === 'layer' ? 'brush' : 'layer')
        else if (event.key.toLowerCase() === 'v')
            pickTool(tool === 'pointer' ? 'brush' : 'pointer')
        else if (event.key.toLowerCase() === 'r')
            turnBy(event.shiftKey ? -TURN_STEP : TURN_STEP)
        else if (event.key === '+' || event.key === '=') zoomBy(ZOOM_STEP)
        else if (event.key === '-') zoomBy(1 / ZOOM_STEP)
        else if (event.key === '0') setView(START_VIEW)
        else if (picked) pickBrush(picked)
        else if (event.key === 'Escape') {
            if (pickedItem) pickShape(null)
            else if (selected.length) setSelection(null)
            else if (tool !== 'brush') setTool('brush')
            else if (option) setOption(null)
        }
    })
    useEffect(() => {
        const down = (event: KeyboardEvent) => onKeyDown(event)
        const up = (event: KeyboardEvent) => {
            if (event.key === ' ') setSpaceHeld(false)
        }
        // Let go of elsewhere: no longer held.
        const away = () => setSpaceHeld(false)
        window.addEventListener('keydown', down)
        window.addEventListener('keyup', up)
        window.addEventListener('blur', away)
        return () => {
            window.removeEventListener('keydown', down)
            window.removeEventListener('keyup', up)
            window.removeEventListener('blur', away)
        }
    }, [])

    return (
        <>
            <div className="flex min-h-0 flex-1">
                <div className="flex min-w-0 flex-1 flex-col">
                    <div className="relative min-h-0 flex-1 p-6">
                        {/* The panel hidden from Options: only this, at
                            the top right, brings it back (as the shot
                            page's settings panel button). */}
                        {!panelShown && (
                            <PzazIconButton
                                label={t(
                                    'drawShot.settings.showPanel',
                                    'Show the panel',
                                )}
                                onClick={() => setPanelShown(true)}
                                className="absolute top-4 right-4 z-20"
                            >
                                <SidebarSimpleIcon />
                            </PzazIconButton>
                        )}
                        <SketchCanvas
                            layers={layers}
                            current={current}
                            canDraw={canDraw}
                            brush={brush}
                            settings={settings}
                            onStroke={(stroke) =>
                                changeLayers((all) =>
                                    all.map((each) =>
                                        each.id === layer.id
                                            ? {
                                                  ...each,
                                                  strokes: [
                                                      ...each.strokes,
                                                      stroke,
                                                  ],
                                              }
                                            : each,
                                    ),
                                )
                            }
                            view={seen}
                            onView={(next) =>
                                setView({ ...next, mirror: false })
                            }
                            moving={hand || spaceHeld}
                            guides={guides}
                            vanishing={history.present.vanishing}
                            onVanishing={(vanishing, options) =>
                                history.commit(
                                    (sketch) => ({ ...sketch, vanishing }),
                                    options,
                                )
                            }
                            tool={tool}
                            selected={selected}
                            onSelect={(ids) => {
                                setSelection({ layerId: layer.id, ids })
                                // Picked lines open their colour; none, back.
                                if (ids.length) setOption('lines')
                                else if (option === 'lines') setOption(null)
                            }}
                            onChangeSelected={changeSelected}
                            onDeleteSelected={deleteSelected}
                            onPickColour={pickColour}
                            pickedShape={pickedItem?.id ?? null}
                            onPickShape={pickShape}
                            onPickText={pickText}
                            onChangeShape={changeShape}
                            onDeleteShape={deleteShape}
                            onDropShape={addShape}
                        />
                        {guides.reference && (
                            <ReferenceCard
                                reference={history.present.reference}
                            />
                        )}
                        {!canDraw && (
                            <p
                                role="status"
                                className="absolute top-8 left-1/2 -translate-x-1/2 rounded-md border border-line bg-white px-3 py-1 text-small text-text-muted"
                            >
                                {layer.visible
                                    ? t(
                                          'drawShot.layers.lockedNote',
                                          '{{name}} is locked. Unlock it to draw on it.',
                                          { name: layer.name },
                                      )
                                    : t(
                                          'drawShot.layers.hiddenNote',
                                          '{{name}} is hidden. Show it to draw on it.',
                                          { name: layer.name },
                                      )}
                            </p>
                        )}
                    </div>
                    {/* Three bars of the same height: the tools on the
                        left (opening when pointed at), the brushes in the
                        middle, undo and redo on the right. */}
                    <footer className="flex items-end justify-between gap-4 px-6 pb-6">
                        <ViewControls
                            view={view}
                            hand={hand}
                            onHand={setHand}
                            tool={tool}
                            onTool={(next) => {
                                setHand(false)
                                pickTool(tool === next ? 'brush' : next)
                            }}
                            onZoom={zoomBy}
                            onReset={() => setView(START_VIEW)}
                        />
                        <div className={`${BAR} items-end gap-2 px-4`}>
                            <BrushRow
                                brush={tool === 'brush' ? brush : null}
                                onPick={pickBrush}
                            />
                        </div>
                        <div className={`${BAR} items-center gap-1 px-3`}>
                            <PzazIconButton
                                label={t('drawShot.undo', 'Undo')}
                                disabled={!history.canUndo}
                                onClick={undo}
                            >
                                <ArrowCounterClockwiseIcon />
                            </PzazIconButton>
                            <PzazIconButton
                                label={t('drawShot.redo', 'Redo')}
                                disabled={!history.canRedo}
                                onClick={redo}
                            >
                                <ArrowClockwiseIcon />
                            </PzazIconButton>
                        </div>
                    </footer>
                </div>
                {panelShown && (
                    <DrawShotPanel
                        layers={layers}
                        current={current}
                        onSelect={(index) => setCurrentId(layers[index].id)}
                        onPatch={(index, patch, options) =>
                            changeLayers(
                                (all) =>
                                    all.map((each, i) =>
                                        i === index
                                            ? { ...each, ...patch }
                                            : each,
                                    ),
                                options,
                            )
                        }
                        onAdd={addLayer}
                        onMoveTo={(from, to) =>
                            changeLayers((all) =>
                                all
                                    .toSpliced(from, 1)
                                    .toSpliced(to, 0, all[from]),
                            )
                        }
                        onClear={() =>
                            changeLayers((all) =>
                                all.map((each, i) =>
                                    i === current
                                        ? {
                                              ...each,
                                              strokes: [],
                                              shapes: [],
                                              texts: [],
                                          }
                                        : each,
                                ),
                            )
                        }
                        onDelete={deleteLayer}
                        title={
                            <PanelTitle
                                downloading={downloading}
                                onDownload={() => void download()}
                                options={showOptions}
                                onOptions={() => {
                                    setOption(null)
                                    setShowOptions(!showOptions)
                                }}
                            />
                        }
                        // undefined, not false, when closed: the panel
                        // shows the tiles only when there's none.
                        settings={
                            showOptions ? (
                                <DrawShotOptions
                                    onFit={() => setView(START_VIEW)}
                                    onZoomIn={() => zoomBy(ZOOM_STEP)}
                                    onZoomOut={() => zoomBy(1 / ZOOM_STEP)}
                                    onTurn={() => turnBy(TURN_STEP)}
                                    onTurnBack={() => turnBy(-TURN_STEP)}
                                    onUndo={undo}
                                    onRedo={redo}
                                    canUndo={history.canUndo}
                                    canRedo={history.canRedo}
                                    onDownload={() => void download()}
                                    downloading={downloading}
                                    onHidePanel={() => setPanelShown(false)}
                                />
                            ) : undefined
                        }
                        // The picked shape gone (undone, or deleted), or the
                        // reference hidden in Guides: the Options.
                        option={
                            (option === 'shape' && !pickedShape) ||
                            (option === 'text-settings' && !pickedText) ||
                            (option === 'lines' && !selected.length) ||
                            (option === 'reference' && !guides.reference)
                                ? null
                                : option
                        }
                        onOption={setOption}
                        brushName={brushNames[brush]}
                        brushSettings={
                            <BrushSettings
                                brush={brush}
                                settings={settings}
                                onChange={change}
                                picking={tool === 'picker'}
                                onPicking={(on) =>
                                    pickTool(on ? 'picker' : 'brush')
                                }
                            />
                        }
                        reference={
                            <ReferenceSection
                                reference={history.present.reference}
                                onChange={changeReference}
                            />
                        }
                        paperShapes={<PaperShapesSection onAdd={addShape} />}
                        texts={<TextSection onAdd={addText} />}
                        textSettings={
                            pickedText && (
                                <TextSettings
                                    key={pickedText.id}
                                    text={pickedText}
                                    focus={pickedText.id === freshText}
                                    onChange={(patch, options) =>
                                        changeShape(
                                            { ...pickedText, ...patch },
                                            options,
                                        )
                                    }
                                />
                            )
                        }
                        shapeSettings={
                            pickedShape && (
                                <ShapeSettings
                                    shape={pickedShape}
                                    onChange={(patch) =>
                                        changeShape({
                                            ...pickedShape,
                                            ...patch,
                                        })
                                    }
                                />
                            )
                        }
                        selectionSettings={
                            selected.length > 0 && (
                                <SelectionSettings
                                    count={selected.length}
                                    colour={pickedColour}
                                    onDelete={deleteSelected}
                                    onColour={(colour) =>
                                        changeSelected(
                                            pickedStrokes.map((stroke) =>
                                                stroke.brush === 'bevel-eraser'
                                                    ? stroke
                                                    : { ...stroke, colour },
                                            ),
                                        )
                                    }
                                />
                            )
                        }
                        actions={
                            <div className="flex flex-col gap-2">
                                <SaveNote state={saving.state} />
                                {downloadFailed && (
                                    <p
                                        role="alert"
                                        className="text-small text-error"
                                    >
                                        {t(
                                            'drawShot.downloadFailed',
                                            'The picture couldn’t be made. Try again.',
                                        )}
                                    </p>
                                )}
                            </div>
                        }
                    />
                )}
            </div>
        </>
    )
}

/** A downloaded picture's name: Drawio and the day, so each day's keeps
 *  its own name. */
export function pictureFileName(day: Date) {
    const pad = (n: number) => String(n).padStart(2, '0')
    return `drawio-${day.getFullYear()}-${pad(day.getMonth() + 1)}-${pad(day.getDate())}.png`
}

/** The bottom bars' look: white pills of one height. */
const BAR = 'flex h-16 shrink-0 rounded-2xl border border-purple-soft bg-white'

/** Opens a part of the tools bar while it's pointed at or has the
 *  keyboard: the 0fr → 1fr grid track animates its width. */
const REVEAL =
    'grid grid-cols-[0fr] opacity-0 group-hover/tools:grid-cols-[1fr] group-hover/tools:opacity-100 group-focus-within/tools:grid-cols-[1fr] group-focus-within/tools:opacity-100 motion-safe:transition-[grid-template-columns,opacity] motion-safe:duration-300 motion-safe:ease-out'

/** The left bar, closed at rest to Move the layer, the hand to move around
 *  and the cursor (pick lines to move or delete them). Pointed at, it opens
 *  to zoom out, the zoom (back to the whole frame when clicked) and zoom in
 *  (Turn the page is only in the Options, on request). The colour picker and the brush's size are in the brush's
 *  settings, in the panel on the right. */
function ViewControls({
    view,
    hand,
    onHand,
    tool,
    onTool,
    onZoom,
    onReset,
}: {
    view: SketchView
    hand: boolean
    onHand: (on: boolean) => void
    tool: SketchTool
    onTool: (tool: SketchTool) => void
    onZoom: (factor: number) => void
    onReset: () => void
}) {
    const { t } = useTranslation('draw')
    const zoom = Math.round(view.zoom * 100)
    return (
        <div
            role="toolbar"
            aria-label={t('drawShot.view.title', 'View')}
            className={`group/tools ${BAR} items-center px-3`}
        >
            <div className="flex items-center gap-1">
                <PzazIconButton
                    label={t('drawShot.view.moveLayer', 'Move the layer (M)')}
                    pressed={!hand && tool === 'layer'}
                    onClick={() => onTool('layer')}
                >
                    <ArrowsOutCardinalIcon aria-hidden />
                </PzazIconButton>
                <PzazIconButton
                    label={t('drawShot.view.move', 'Move around')}
                    pressed={hand}
                    onClick={() => onHand(!hand)}
                >
                    <HandIcon aria-hidden />
                </PzazIconButton>
                <PzazIconButton
                    label={t(
                        'drawShot.view.pointer',
                        'Cursor: pick lines to move or delete (V)',
                    )}
                    pressed={!hand && tool === 'pointer'}
                    onClick={() => onTool('pointer')}
                >
                    <CursorIcon aria-hidden />
                </PzazIconButton>
            </div>
            <div className={REVEAL}>
                <div className="flex min-w-0 items-center gap-1 overflow-hidden py-1 pl-1">
                    <PzazToolbarDivider />
                    <PzazIconButton
                        label={t('drawShot.view.zoomOut', 'Zoom out')}
                        disabled={view.zoom <= MIN_ZOOM}
                        onClick={() => onZoom(1 / ZOOM_STEP)}
                    >
                        <MagnifyingGlassMinusIcon aria-hidden />
                    </PzazIconButton>
                    <PzazButton
                        variant="secondary"
                        size="small"
                        className="min-w-16 shrink-0 rounded-lg border-transparent bg-lilac text-purple"
                        aria-label={t(
                            'drawShot.view.reset',
                            'Zoom {{zoom}}%: back to the whole frame',
                            { zoom },
                        )}
                        onClick={onReset}
                    >
                        {`${zoom}%`}
                    </PzazButton>
                    <PzazIconButton
                        label={t('drawShot.view.zoomIn', 'Zoom in')}
                        disabled={view.zoom >= MAX_ZOOM}
                        onClick={() => onZoom(ZOOM_STEP)}
                    >
                        <MagnifyingGlassPlusIcon aria-hidden />
                    </PzazIconButton>
                </div>
            </div>
        </div>
    )
}
