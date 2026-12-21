import type { MouseEvent } from 'react'
import {
    ArmchairIcon,
    ArrowRightIcon,
    BirdIcon,
    BugIcon,
    CircleIcon,
    DogIcon,
    DotsSixVerticalIcon,
    EyeIcon,
    EyeSlashIcon,
    FishIcon,
    GhostIcon,
    ImageIcon,
    LineSegmentIcon,
    PaintBrushIcon,
    PencilSimpleIcon,
    PersonSimpleIcon,
    RectangleIcon,
    TextTIcon,
    WaveSineIcon,
    type Icon,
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
    arrayMove,
    sortableKeyboardCoordinates,
    useSortable,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

import { PzazButton, PzazIconButton } from '@/shared/ui'

import { cn } from '@/shared/lib/utils'
import { usePrefersReducedMotion } from '@/shared/lib/usePrefersReducedMotion'

import {
    useButtonSize,
    useIconButtonSize,
    useTouchscreen,
} from '../lib/use-touchscreen'
import { assignedName, type Assignables } from '../model/assign'
import { OBJECT_REF, elementById } from '../model/elements'
import type { FigureRig, Layer, Stroke } from '../model/types'
import { ElementPreview, useElementNames } from './ElementsPanel'
import { useElementPack } from './packNames'
import { useToolLabels } from './useToolLabels'

/** An object in the list: everything drawn but the eraser's strokes, which
 *  only rub out what's under them. */
export type DrawnObject = Stroke & { t: Exclude<Stroke['t'], 'eraser'> }
export const isObject = (s: Stroke): s is DrawnObject => s.t !== 'eraser'

const ICONS: Record<DrawnObject['t'], Icon> = {
    pencil: PencilSimpleIcon,
    brush: PaintBrushIcon,
    line: LineSegmentIcon,
    rect: RectangleIcon,
    ellipse: CircleIcon,
    arrow: ArrowRightIcon,
    text: TextTIcon,
    image: ImageIcon,
    element: ArmchairIcon,
    figure: PersonSimpleIcon,
}
/** The animal shapes' icons. */
const ANIMAL_ICONS: Partial<Record<FigureRig, Icon>> = {
    animal: DogIcon,
    winged: BirdIcon,
    swimmer: FishIcon,
    legless: WaveSineIcon,
    manyLegs: BugIcon,
    tentacles: GhostIcon,
}
/** The icon of an object's kind: its shape's for an animal, the element's own
 *  drawing for an element (an armchair until the pack has loaded). */
export function KindIcon({ stroke }: { stroke: DrawnObject }) {
    const className = 'shrink-0 text-text-muted'
    // Read so the row draws again once the pack has loaded.
    useElementPack()
    const element = stroke.t === 'element' ? elementById(stroke.ref) : undefined
    if (element)
        return (
            <span
                aria-hidden
                className="inline-flex size-5 shrink-0 text-text-muted [&_svg]:size-full"
            >
                <ElementPreview def={element} />
            </span>
        )
    const Kind =
        (stroke.t === 'figure' && ANIMAL_ICONS[stroke.rig]) || ICONS[stroke.t]
    return <Kind aria-hidden className={className} />
}

/** What a row calls an object: who it's given to, else its text, the
 *  element's name, or what kind it is. */
export function useObjectName(assignables: Assignables | undefined) {
    const { t } = useTranslation('draw')
    const tools = useToolLabels()
    const { nameOf } = useElementNames()
    return (s: DrawnObject): string => {
        const given = assignedName(s, assignables)
        if (given) return given
        switch (s.t) {
            case 'text':
                return s.text.trim() || tools.text
            case 'image':
                return t('layers.objects.picture', 'Picture')
            case 'element': {
                if (s.ref === OBJECT_REF)
                    return t('layers.objects.object', 'Object')
                const element = elementById(s.ref)
                return element
                    ? nameOf(element)
                    : t('layers.objects.element', 'Element')
            }
            case 'figure':
                switch (s.rig) {
                    case 'animal':
                        return t('layers.objects.fourLegs', 'Four legs')
                    case 'winged':
                        return t('layers.objects.wingedBiped', 'Winged biped')
                    case 'swimmer':
                        return t('layers.objects.finSwimmer', 'Fin swimmer')
                    case 'legless':
                        return t('layers.objects.limbless', 'Limbless')
                    case 'manyLegs':
                        return t('layers.objects.manyLegs', 'Many legs')
                    case 'tentacles':
                        return t('layers.objects.softArms', 'Soft arms')
                    default:
                        return t('layers.objects.person', 'Stickman')
                }
            default:
                return tools[s.t]
        }
    }
}

/**
 * A layer's objects, as Photoshop lists its layers: every shape, line,
 * text, figure, element and picture its own row, the one in front first.
 * Clicking one picks it on the drawing (Shift or Ctrl/⌘ adds it to what's
 * picked in the same layer); dragging one up brings it forward, down sends
 * it back. Given `onToggle`, each has an eye to hide it on the picture and
 * show it again.
 */
export function LayerObjects({
    layer,
    selection,
    assignables,
    onPick,
    onReorder,
    onToggle,
}: {
    layer: Layer
    /** What's picked on the drawing, by id. */
    selection: string[]
    assignables?: Assignables
    /** `add`: added to what's picked instead of replacing it. */
    onPick: (id: string, add: boolean) => void
    /** The layer's strokes in their new order. */
    onReorder: (strokes: Stroke[]) => void
    /** Hides an object (`hidden`) or shows it again. */
    onToggle?: (id: string, hidden: boolean) => void
}) {
    const { t } = useTranslation('draw')
    const nameOf = useObjectName(assignables)
    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        }),
    )
    // The one painted last is in front: listed first.
    const objects = layer.strokes.filter(isObject).reverse()
    if (objects.length === 0) return null
    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={({ active, over }) => {
                if (layer.locked || !over || active.id === over.id) return
                const from = layer.strokes.findIndex((s) => s.id === active.id)
                const to = layer.strokes.findIndex((s) => s.id === over.id)
                if (from >= 0 && to >= 0)
                    onReorder(arrayMove(layer.strokes, from, to))
            }}
        >
            <SortableContext
                items={objects.map((s) => s.id)}
                strategy={verticalListSortingStrategy}
            >
                <ul
                    aria-label={t('layers.objects.list', 'In {{name}}', {
                        name: layer.name,
                    })}
                    className="m-0 flex list-none flex-col gap-1 py-1 pr-1 pl-6"
                >
                    {objects.map((s) => (
                        <ObjectRow
                            key={s.id}
                            stroke={s}
                            name={nameOf(s)}
                            picked={selection.includes(s.id)}
                            locked={layer.locked}
                            onToggle={
                                onToggle && (() => onToggle(s.id, !s.hidden))
                            }
                            onPick={(event) =>
                                onPick(
                                    s.id,
                                    event.shiftKey ||
                                        event.metaKey ||
                                        event.ctrlKey,
                                )
                            }
                        />
                    ))}
                </ul>
            </SortableContext>
        </DndContext>
    )
}

/** An object's row: a handle to drag it (shown on hover), what kind it is,
 *  its name, which picks it, and its eye when it can be hidden. */
function ObjectRow({
    stroke,
    name,
    picked,
    locked,
    onToggle,
    onPick,
}: {
    stroke: DrawnObject
    name: string
    picked: boolean
    locked: boolean
    onToggle?: () => void
    onPick: (event: MouseEvent) => void
}) {
    const { t } = useTranslation('draw')
    const iconSize = useIconButtonSize('small')
    const buttonSize = useButtonSize('small')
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
        id: stroke.id,
        disabled: locked,
        transition: reduceMotion ? null : undefined,
    })
    return (
        <li
            ref={setNodeRef}
            style={{
                transform: CSS.Translate.toString(
                    transform && { ...transform, x: 0 },
                ),
                transition,
            }}
            className={cn(
                'group/object relative flex items-center gap-1 rounded-md px-1',
                picked ? 'bg-lilac' : 'bg-white',
                isDragging && 'z-10 border border-purple',
            )}
        >
            {!locked && (
                <PzazIconButton
                    size={iconSize}
                    label={t(
                        'layers.objects.drag',
                        'Drag {{name}} up or down',
                        {
                            name,
                        },
                    )}
                    className={cn(
                        'cursor-grab touch-none text-text-muted active:cursor-grabbing',
                        !touchscreen &&
                            !isDragging &&
                            'opacity-0 group-hover/object:opacity-100 focus-visible:opacity-100',
                    )}
                    {...attributes}
                    {...listeners}
                >
                    <DotsSixVerticalIcon aria-hidden />
                </PzazIconButton>
            )}
            <KindIcon stroke={stroke} />
            <PzazButton
                type="button"
                variant="link"
                size={buttonSize}
                aria-label={t('layers.objects.pick', 'Pick {{name}}', { name })}
                aria-pressed={picked}
                className="min-w-0 flex-1 justify-start"
                onClick={onPick}
            >
                <span className={cn('truncate', stroke.hidden && 'opacity-50')}>
                    {name}
                </span>
            </PzazButton>
            {onToggle && (
                <PzazIconButton
                    size={iconSize}
                    label={
                        stroke.hidden
                            ? t('layers.objects.show', 'Show {{name}}', {
                                  name,
                              })
                            : t('layers.objects.hide', 'Hide {{name}}', {
                                  name,
                              })
                    }
                    onClick={onToggle}
                >
                    {stroke.hidden ? (
                        <EyeSlashIcon aria-hidden />
                    ) : (
                        <EyeIcon aria-hidden />
                    )}
                </PzazIconButton>
            )}
        </li>
    )
}
