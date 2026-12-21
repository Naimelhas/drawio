import { useRef, useState, type ReactNode } from 'react'
import {
    BroomIcon,
    CaretDownIcon,
    CaretRightIcon,
    DotsSixVerticalIcon,
    DropHalfIcon,
    EyeIcon,
    EyeSlashIcon,
    LockSimpleIcon,
    LockSimpleOpenIcon,
    PlusIcon,
    SlidersHorizontalIcon,
    StackIcon,
    StackSimpleIcon,
    TrashIcon,
    XIcon,
} from '@phosphor-icons/react'
import { useTranslation } from 'react-i18next'
import {
    DndContext,
    KeyboardSensor,
    PointerSensor,
    closestCenter,
    useSensor,
    useSensors,
} from '@dnd-kit/core'
import {
    SortableContext,
    sortableKeyboardCoordinates,
    useSortable,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

import {
    Popover,
    PopoverContent,
    PopoverTrigger,
    PzazButton,
    PzazIconButton,
    PzazTileButton,
    PzazInput,
    PzazScrollArea,
    PzazSlider,
    PzazTabTrack,
    PzazTag,
} from '@/shared/ui'

import { cn } from '@/shared/lib/utils'
import { usePrefersReducedMotion } from '@/shared/lib/usePrefersReducedMotion'

import {
    useButtonSize,
    useIconButtonSize,
    useTouchscreen,
} from '../lib/use-touchscreen'
import type { Assignables } from '../model/assign'
import { withHidden } from '../model/model'
import type { Layer } from '../model/types'
import { LayerObjects } from './LayerObjects'
import { StackedOptions } from './OptionField'

/** What the list needs of a layer: Draw's, or Draw a shot's (whose lines
 *  are its brushes'). */
export type ListedLayer = Pick<
    Layer,
    'id' | 'name' | 'visible' | 'locked' | 'opacity'
> & { strokes: readonly object[] }

/** The current panel's layers, the top one first, each with its objects
 *  under it (`LayerObjects`, Draw's layers only) when they're given. */
export function LayersPanel<L extends ListedLayer = Layer>({
    layers,
    current,
    onSelect,
    objects,
    onPatch,
    onAdd,
    onMoveTo,
    onClear,
    onDelete,
    canDelete,
    onClose,
    sheet = false,
    properties,
    children,
    footer,
    foldable = false,
    underLayers,
    underLayersPicked,
}: {
    layers: L[]
    current: number
    onSelect: (index: number) => void
    /** Each layer's objects listed under it, to pick and reorder (Draw's
     *  layers only). */
    objects?: {
        selection: string[]
        assignables?: Assignables
        onPick: (index: number, id: string, add: boolean) => void
    }
    /** `record: false`: part of the same drag, undone together with it. */
    onPatch: (
        index: number,
        patch: Partial<L>,
        options?: { record?: boolean },
    ) => void
    onAdd: () => void
    /** Dragged in the list: the layer at `from` goes to the place `to`. */
    onMoveTo: (from: number, to: number) => void
    onClear: () => void
    onDelete: () => void
    /** Off: Delete layer can't be used (the last layer). */
    canDelete?: boolean
    /** Folded over the drawing: closes it. */
    onClose?: () => void
    /** In a phone's sheet: as wide as the screen. */
    sheet?: boolean
    /** Above the layers, in the same column: the chosen tool's options. */
    properties?: ReactNode
    /** Under the layers, in the same column. */
    children?: ReactNode
    /** At the very bottom of the card, under both tabs: the big render
     *  button, set in as the Board's shot panel's. */
    footer?: ReactNode
    /** The layers folded into a Layers row, closed at first, as the shot's
     *  Composite layer shows them (`ShotLayersDrawer`, on request): Draw a
     *  shot's. */
    foldable?: boolean
    /** Under the list's last (bottom) layer, as one more layer that can't
     *  be dragged: Draw a shot's shot picture. */
    underLayers?: ReactNode
    /** What's under the layers, picked in their place: no layer is
     *  current, and the actions under the list act on it (its opacity; no
     *  clear or delete). */
    underLayersPicked?: PickedUnderLayers
}) {
    const { t } = useTranslation('draw')
    const [unfolded, setUnfolded] = useState(false)
    const iconSize = useIconButtonSize('small')
    const layer = layers[current]
    // With something picked, the panel has two tabs: Layers, and its
    // Properties, which open by themselves on a pick on the drawing. One
    // picked from the list stays in Layers.
    const pickedKey = objects?.selection.join(' ') ?? ''
    const [tab, setTab] = useState<'layers' | 'properties'>('layers')
    const [seenPick, setSeenPick] = useState(pickedKey)
    const [pickingInList, setPickingInList] = useState(false)
    if (pickedKey !== seenPick) {
        setSeenPick(pickedKey)
        setPickingInList(false)
        if (pickedKey && !pickingInList) setTab('properties')
    }
    const tabbed = Boolean(properties) && pickedKey !== ''
    const showing = tabbed ? tab : 'layers'
    const tabLabels = {
        layers: t('layers.title', 'Layers'),
        properties: t('layers.properties', 'Properties'),
    }
    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        }),
    )
    const layerList = (
        <>
            <PzazScrollArea className="min-h-0 flex-1">
                {/* Dragging a layer by its handle puts it where it's
            dropped; the list shows the top layer first. */}
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={({ active, over }) => {
                        if (!over || active.id === over.id) return
                        const from = layers.findIndex(
                            (each) => each.id === active.id,
                        )
                        const to = layers.findIndex(
                            (each) => each.id === over.id,
                        )
                        if (from >= 0 && to >= 0) onMoveTo(from, to)
                    }}
                >
                    <SortableContext
                        items={layers.map((each) => each.id).reverse()}
                        strategy={verticalListSortingStrategy}
                    >
                        <ul className="m-0 flex list-none flex-col gap-2 p-2">
                            {layers
                                .map((each, index) => ({
                                    each,
                                    index,
                                }))
                                .reverse()
                                .map(({ each, index }) => (
                                    <LayerRow
                                        key={each.id}
                                        layer={each}
                                        current={
                                            !underLayersPicked &&
                                            index === current
                                        }
                                        onSelect={() => onSelect(index)}
                                        onPatch={(patch) =>
                                            onPatch(index, patch as Partial<L>)
                                        }
                                    >
                                        {objects && (
                                            <LayerObjects
                                                // Only given with
                                                // Draw's layers.
                                                layer={each as unknown as Layer}
                                                selection={
                                                    index === current
                                                        ? objects.selection
                                                        : []
                                                }
                                                assignables={
                                                    objects.assignables
                                                }
                                                onPick={(id, add) => {
                                                    // Only while it
                                                    // changes the pick.
                                                    if (add || pickedKey !== id)
                                                        setPickingInList(true)
                                                    objects.onPick(
                                                        index,
                                                        id,
                                                        add,
                                                    )
                                                }}
                                                onReorder={(strokes) =>
                                                    onPatch(index, {
                                                        strokes,
                                                    } as unknown as Partial<L>)
                                                }
                                                onToggle={(id, hidden) =>
                                                    onPatch(index, {
                                                        strokes: withHidden(
                                                            (
                                                                each as unknown as Layer
                                                            ).strokes,
                                                            id,
                                                            hidden,
                                                        ),
                                                    } as unknown as Partial<L>)
                                                }
                                            />
                                        )}
                                    </LayerRow>
                                ))}
                        </ul>
                    </SortableContext>
                </DndContext>
                {underLayers}
            </PzazScrollArea>
            <LayerActions
                layer={layer}
                onAdd={onAdd}
                onPatch={(patch, options) => onPatch(current, patch, options)}
                onClear={onClear}
                onDelete={onDelete}
                canDelete={canDelete}
                picked={underLayersPicked}
                className="justify-between border-t border-line px-4 py-2"
            />
        </>
    )
    return (
        <aside
            aria-label={t('layers.title', 'Layers')}
            className={
                sheet
                    ? 'flex min-h-0 w-full flex-1 flex-col bg-white'
                    : // The size and shape of the shot's panel on the board
                      // (`ShotDetails`): one rounded white card, set in from
                      // the edges on the page's background.
                      'flex h-full w-[450px] max-w-full shrink-0 flex-col bg-paper p-2'
            }
        >
            <div
                className={
                    sheet
                        ? 'flex min-h-0 flex-1 flex-col'
                        : 'flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-lilac bg-white'
                }
            >
                {properties && !tabbed && (
                    // Up to half the column, so the layers keep room.
                    <div className="max-h-1/2 shrink-0 overflow-y-auto">
                        {properties}
                    </div>
                )}
                {foldable ? (
                    <>
                        {/* Folded, the layers sit at the bottom, right above
                            the footer, with what's passed in above them. */}
                        {/* Its scroll bar hidden, as the shot panel's (on
                            request): it still scrolls when it's too long. */}
                        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            {children}
                        </div>
                        <LayersFold
                            title={tabLabels.layers}
                            open={unfolded}
                            onOpenChange={setUnfolded}
                        >
                            {layerList}
                        </LayersFold>
                    </>
                ) : (
                    <>
                        <div className="flex items-center justify-between gap-2 px-4 py-2">
                            {tabbed ? (
                                // The tabs of the Board's shot panel and Film Deck.
                                <PzazTabTrack
                                    label={t(
                                        'layers.tabs',
                                        'Layers and properties',
                                    )}
                                    activeId={showing}
                                    onChange={(id) =>
                                        setTab(
                                            id === 'properties' ? id : 'layers',
                                        )
                                    }
                                    items={[
                                        {
                                            id: 'layers',
                                            label: tabLabels.layers,
                                            icon: <StackIcon />,
                                        },
                                        {
                                            id: 'properties',
                                            label: tabLabels.properties,
                                            icon: <SlidersHorizontalIcon />,
                                        },
                                    ]}
                                />
                            ) : (
                                <h2 className="m-0 text-body-strong text-text">
                                    {tabLabels.layers}
                                </h2>
                            )}
                            {onClose && (
                                <PzazIconButton
                                    size={iconSize}
                                    label={t('layers.close', 'Close layers')}
                                    onClick={onClose}
                                >
                                    <XIcon aria-hidden />
                                </PzazIconButton>
                            )}
                        </div>
                        {showing === 'properties' ? (
                            <PzazScrollArea className="min-h-0 flex-1">
                                {/* Listed one under another, as a form. */}
                                <StackedOptions value>
                                    {properties}
                                </StackedOptions>
                            </PzazScrollArea>
                        ) : (
                            layerList
                        )}
                    </>
                )}
                {!foldable && children}
                {footer && (
                    // Folded (Draw a shot), its buttons set in further
                    // from the sides (on request).
                    <div
                        className={cn(
                            'flex shrink-0 flex-col pt-3 pb-5',
                            foldable ? 'px-4' : 'px-3',
                        )}
                    >
                        {footer}
                    </div>
                )}
            </div>
        </aside>
    )
}

/**
 * The layers folded into one row, as the shot's Composite layer shows them
 * (`ShotLayersDrawer`, on request): its icon, Layers and ›, closed at
 * first. Clicked, it opens into a card with the layers and their actions,
 * its arrow down closing it again.
 */
function LayersFold({
    title,
    open,
    onOpenChange,
    children,
}: {
    title: string
    open: boolean
    onOpenChange: (open: boolean) => void
    children: ReactNode
}) {
    return (
        // Set in as the options above it, so it's no wider than them
        // (on request).
        <div className="flex min-h-0 shrink flex-col px-4 py-2">
            {open ? (
                <section
                    aria-label={title}
                    className="flex max-h-96 min-h-0 flex-col overflow-hidden rounded-xl border border-lilac bg-paper motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-top-2 motion-safe:duration-300 motion-safe:ease-out"
                >
                    <h2 className="m-0 shrink-0">
                        <PzazTileButton
                            aria-expanded
                            onClick={() => onOpenChange(false)}
                            className="flex w-full items-center gap-2 px-3 py-3 text-left text-body-strong text-text [&_svg]:size-4"
                        >
                            <StackSimpleIcon aria-hidden />
                            {title}
                            <CaretDownIcon
                                aria-hidden
                                className="ml-auto text-purple"
                            />
                        </PzazTileButton>
                    </h2>
                    <div className="flex min-h-0 flex-1 flex-col bg-white">
                        {children}
                    </div>
                </section>
            ) : (
                <h2 className="m-0">
                    <PzazTileButton
                        aria-expanded={false}
                        onClick={() => onOpenChange(true)}
                        className="flex w-full items-center gap-2 rounded-xl border border-lilac bg-white px-3 py-3 text-left text-body-strong text-text transition-colors hover:border-purple hover:bg-paper [&_svg]:size-4"
                    >
                        <StackSimpleIcon aria-hidden />
                        {title}
                        <CaretRightIcon
                            aria-hidden
                            className="ml-auto text-purple"
                        />
                    </PzazTileButton>
                </h2>
            )}
        </div>
    )
}

/** Something under the layers picked in their place (Draw a shot's shot
 *  picture): its opacity, to change with the opacity under the list. */
export type PickedUnderLayers = {
    /** The opacity button's and slider's name. */
    label: string
    opacity: number
    /** `record: false`: part of the same drag, undone together with it. */
    onOpacity: (opacity: number, options?: { record?: boolean }) => void
}

/** The current layer's buttons under the layers (Freedraw's), and in the
 *  shot page's drawing panel: Add a layer, Layer opacity (unless `opacity`
 *  is off: the shot page has it elsewhere, `LayerOpacity`), Clear layer
 *  (Freedraw's only: taken out of the shot page on request) and Delete
 *  layer. */
export function LayerActions<L extends ListedLayer>({
    layer,
    onAdd,
    onPatch,
    onClear,
    onDelete,
    canDelete = true,
    opacity = true,
    picked,
    className,
}: {
    layer: L
    /** Without it, no Add a layer (an added Drawing layer on a shot). */
    onAdd?: () => void
    /** `record: false`: part of the same drag, undone together with it. */
    onPatch: (patch: Partial<L>, options?: { record?: boolean }) => void
    /** Without it, no Clear layer (the shot page's drawing). */
    onClear?: () => void
    /** Without it, no Delete layer (an added Drawing layer on a shot). */
    onDelete?: () => void
    /** Off: Delete layer can't be used (the last layer). */
    canDelete?: boolean
    /** Off: no Layer opacity here. */
    opacity?: boolean
    /** Picked instead of the layer: the opacity is its own, and Clear
     *  layer and Delete layer are off. */
    picked?: PickedUnderLayers
    className?: string
}) {
    const { t } = useTranslation('draw')
    const iconSize = useIconButtonSize('small')
    return (
        <div
            role="group"
            aria-label={t('layers.actions', 'Layer actions')}
            className={cn('flex items-center gap-1', className)}
        >
            {onAdd && (
                <PzazIconButton
                    size={iconSize}
                    label={t('layers.add', 'Add a layer')}
                    onClick={onAdd}
                >
                    <PlusIcon aria-hidden />
                </PzazIconButton>
            )}
            {opacity &&
                (picked ? (
                    <LayerOpacity
                        layer={{ opacity: picked.opacity }}
                        onPatch={(patch, options) => {
                            if (patch.opacity !== undefined)
                                picked.onOpacity(patch.opacity, options)
                        }}
                        label={picked.label}
                    />
                ) : (
                    <LayerOpacity layer={layer} onPatch={onPatch} />
                ))}
            {onClear && (
                <PzazIconButton
                    size={iconSize}
                    label={t('layers.clear', 'Clear layer')}
                    disabled={Boolean(picked) || layer.strokes.length === 0}
                    onClick={onClear}
                >
                    <BroomIcon aria-hidden />
                </PzazIconButton>
            )}
            {onDelete && (
                <PzazIconButton
                    size={iconSize}
                    tone="danger"
                    label={t('layers.delete', 'Delete layer')}
                    disabled={Boolean(picked) || !canDelete}
                    onClick={onDelete}
                >
                    <TrashIcon aria-hidden />
                </PzazIconButton>
            )}
        </div>
    )
}

/** Layer opacity: a button with the current layer's opacity slider. */
export function LayerOpacity<L extends Pick<ListedLayer, 'opacity'>>({
    layer,
    onPatch,
    label,
}: {
    layer: L
    /** `record: false`: part of the same drag, undone together with it. */
    onPatch: (patch: Partial<L>, options?: { record?: boolean }) => void
    /** The button's and slider's name, when it isn't a layer's. */
    label?: string
}) {
    const { t } = useTranslation('draw')
    const name = label ?? t('layers.opacity', 'Layer opacity')
    const sliding = useRef(false)
    const iconSize = useIconButtonSize('small')
    return (
        <Popover>
            <PopoverTrigger asChild>
                <PzazIconButton size={iconSize} label={name}>
                    <DropHalfIcon aria-hidden />
                </PzazIconButton>
            </PopoverTrigger>
            <PopoverContent
                side="top"
                className="flex h-48 w-auto justify-center p-3"
                // A drag is one step to undo, however many values it
                // passes.
                onPointerDownCapture={() => {
                    sliding.current = false
                }}
            >
                <PzazSlider
                    size="small"
                    orientation="vertical"
                    valueInThumb
                    tone="soft"
                    formatThumbValue={(value) => `${Math.round(value * 100)}%`}
                    min={0}
                    max={1}
                    step={0.05}
                    value={[layer.opacity]}
                    onValueChange={([opacity]) => {
                        onPatch({ opacity } as Partial<L>, {
                            record: !sliding.current,
                        })
                        sliding.current = true
                    }}
                    onValueCommit={() => {
                        sliding.current = false
                    }}
                    aria-label={name}
                />
            </PopoverContent>
        </Popover>
    )
}

/** A layer in the list: a handle to drag it (shown on hover), show or
 *  hide, its name, then lock or unlock; its objects (`children`) under it,
 *  folded away with the arrow. */
function LayerRow({
    layer,
    current,
    onSelect,
    onPatch,
    children,
}: {
    layer: ListedLayer
    current: boolean
    onSelect: () => void
    onPatch: (patch: Partial<ListedLayer>) => void
    children?: ReactNode
}) {
    const [folded, setFolded] = useState(false)
    const hasObjects = layer.strokes.some(
        (s) => !('t' in s) || s.t !== 'eraser',
    )
    const { t } = useTranslation('draw')
    const iconSize = useIconButtonSize('small')
    // No hover on a touchscreen: the handle shows all the time there.
    const touchscreen = useTouchscreen()
    const reduceMotion = usePrefersReducedMotion()
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id: layer.id,
        // No sliding into place for people who asked for less motion.
        transition: reduceMotion ? null : undefined,
    })
    return (
        <li
            ref={setNodeRef}
            style={{
                // Up and down only.
                transform: CSS.Translate.toString(
                    transform && { ...transform, x: 0 },
                ),
                transition,
            }}
            className={cn(
                'relative flex flex-col rounded-md border border-line bg-white',
                isDragging && 'z-10 border-purple',
            )}
        >
            <div
                className={cn(
                    'group flex items-center gap-1 rounded-md px-2 py-3',
                    current && 'bg-lilac',
                )}
            >
                <PzazIconButton
                    size={iconSize}
                    label={t('layers.drag', 'Drag {{name}} up or down', {
                        name: layer.name,
                    })}
                    className={cn(
                        'cursor-grab touch-none text-text-muted active:cursor-grabbing',
                        !touchscreen &&
                            !isDragging &&
                            'opacity-0 group-hover:opacity-100 focus-visible:opacity-100',
                    )}
                    {...attributes}
                    {...listeners}
                >
                    <DotsSixVerticalIcon aria-hidden />
                </PzazIconButton>
                <PzazIconButton
                    size={iconSize}
                    label={
                        layer.visible
                            ? t('layers.hide', 'Hide {{name}}', {
                                  name: layer.name,
                              })
                            : t('layers.show', 'Show {{name}}', {
                                  name: layer.name,
                              })
                    }
                    onClick={() => onPatch({ visible: !layer.visible })}
                >
                    {layer.visible ? (
                        <EyeIcon aria-hidden />
                    ) : (
                        <EyeSlashIcon aria-hidden />
                    )}
                </PzazIconButton>
                <LayerName
                    layer={layer}
                    current={current}
                    onSelect={onSelect}
                    onRename={(name) => onPatch({ name })}
                />
                <PzazIconButton
                    size={iconSize}
                    label={
                        layer.locked
                            ? t('layers.unlock', 'Unlock {{name}}', {
                                  name: layer.name,
                              })
                            : t('layers.lock', 'Lock {{name}}', {
                                  name: layer.name,
                              })
                    }
                    onClick={() => onPatch({ locked: !layer.locked })}
                >
                    {layer.locked ? (
                        <LockSimpleIcon aria-hidden />
                    ) : (
                        <LockSimpleOpenIcon aria-hidden />
                    )}
                </PzazIconButton>
                {children && hasObjects && (
                    <PzazIconButton
                        size={iconSize}
                        label={
                            folded
                                ? t(
                                      'layers.objects.unfold',
                                      'Show what’s in {{name}}',
                                      {
                                          name: layer.name,
                                      },
                                  )
                                : t('layers.objects.fold', 'Fold {{name}}', {
                                      name: layer.name,
                                  })
                        }
                        aria-expanded={!folded}
                        onClick={() => setFolded(!folded)}
                    >
                        {folded ? (
                            <CaretRightIcon aria-hidden />
                        ) : (
                            <CaretDownIcon aria-hidden />
                        )}
                    </PzazIconButton>
                )}
            </div>
            {!folded && children}
        </li>
    )
}

/** A layer's name, how many strokes it has, and renaming it: a double
 *  click on the name, or F2 with the focus on it. */
function LayerName({
    layer,
    current,
    onSelect,
    onRename,
}: {
    layer: ListedLayer
    current: boolean
    onSelect: () => void
    onRename: (name: string) => void
}) {
    const { t } = useTranslation('draw')
    const [renaming, setRenaming] = useState(false)
    const cancelled = useRef(false)
    // Enter or Escape in the field gives the focus back to the name.
    const refocus = useRef(false)
    const buttonSize = useButtonSize('small')
    const count = layer.strokes.length

    const startRenaming = () => {
        cancelled.current = false
        setRenaming(true)
    }
    const finish = (typed: string) => {
        setRenaming(false)
        const name = typed.trim()
        if (!cancelled.current && name && name !== layer.name) onRename(name)
    }

    if (renaming)
        return (
            <PzazInput
                size="small"
                autoFocus
                defaultValue={layer.name}
                aria-label={t('layers.name', 'Layer name')}
                className="flex-1"
                onFocus={(event) => event.target.select()}
                onBlur={(event) => finish(event.target.value)}
                onKeyDown={(event) => {
                    if (event.nativeEvent.isComposing) return
                    if (event.key !== 'Enter' && event.key !== 'Escape') return
                    event.preventDefault()
                    cancelled.current = event.key === 'Escape'
                    refocus.current = true
                    // Leaving the field is what finishes it.
                    event.currentTarget.blur()
                }}
            />
        )
    return (
        <>
            <PzazButton
                ref={(button) => {
                    if (button && refocus.current) {
                        refocus.current = false
                        button.focus()
                    }
                }}
                type="button"
                variant="link"
                size={buttonSize}
                aria-pressed={current}
                className="min-w-0 flex-1 justify-start"
                onClick={onSelect}
                onDoubleClick={startRenaming}
                onKeyDown={(event) => {
                    if (event.key !== 'F2') return
                    event.preventDefault()
                    startRenaming()
                }}
            >
                <span className="truncate">{layer.name}</span>
            </PzazButton>
            {count > 0 && (
                <PzazTag>
                    <span aria-hidden>{count}</span>
                    <span className="sr-only">
                        {t('layers.strokes', '{{count}} strokes', {
                            count,
                            defaultValue_one: '1 stroke',
                        })}
                    </span>
                </PzazTag>
            )}
        </>
    )
}
