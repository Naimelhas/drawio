import { Suspense, use, useEffect, useState, type DragEvent } from 'react'
import { CaretLeftIcon, MagnifyingGlassIcon } from '@phosphor-icons/react'
import { useTranslation } from 'react-i18next'

import {
    PzazButton,
    PzazIconButton,
    PzazInput,
    PzazScrollArea,
    PzazTileButton,
} from '@/shared/ui'

import { usePrefersReducedMotion } from '@/shared/lib/usePrefersReducedMotion'
import { SCROLL_FADE_MASK } from '@/shared/lib/scroll-fade'
import { cn } from '@/shared/lib/utils'

import {
    elementById,
    searchElements,
    type ElementDef,
    type ElementGroup,
} from '../model/elements'
import { loadElementLibrary, useElementPack, usePackNames } from './packNames'
import { InSidePanel } from './SidePanel'

/** What a dragged element carries: its id in the library. */
export const ELEMENT_DRAG_TYPE = 'application/x-pzaz-element'

/** The library's names, each its own `t()` so they're found to translate:
 *  the pack's (English until they've loaded) and the first elements', which
 *  drawings may still have. */
export function useElementNames(): {
    nameOf: (each: ElementDef) => string
    groupNameOf: (group: ElementGroup) => string
} {
    const { t } = useTranslation('draw')
    const pack = useElementPack()
    const packNames = usePackNames()
    const packGroups = packNames?.packGroupNames(t) ?? {}
    const packItems = packNames?.packNames(t) ?? {}
    const groups: Record<string, string> = {
        furniture: t('elements.groups.furniture', 'Furniture'),
        vehicles: t('elements.groups.vehicles', 'Vehicles'),
        nature: t('elements.groups.nature', 'Nature'),
        buildings: t('elements.groups.buildings', 'Buildings'),
        props: t('elements.groups.props', 'Props'),
        food: t('elements.groups.food', 'Food and drink'),
        tech: t('elements.groups.tech', 'Tech'),
    }
    const names: Record<string, string> = {
        chair: t('elements.names.chair', 'Chair'),
        armchair: t('elements.names.armchair', 'Armchair'),
        sofa: t('elements.names.sofa', 'Sofa'),
        table: t('elements.names.table', 'Table'),
        desk: t('elements.names.desk', 'Desk'),
        bed: t('elements.names.bed', 'Bed'),
        lamp: t('elements.names.lamp', 'Lamp'),
        bookshelf: t('elements.names.bookshelf', 'Bookshelf'),
        stool: t('elements.names.stool', 'Stool'),
        wardrobe: t('elements.names.wardrobe', 'Wardrobe'),
        bathtub: t('elements.names.bathtub', 'Bathtub'),
        bench: t('elements.names.bench', 'Bench'),
        car: t('elements.names.car', 'Car'),
        bus: t('elements.names.bus', 'Bus'),
        truck: t('elements.names.truck', 'Lorry'),
        van: t('elements.names.van', 'Van'),
        bicycle: t('elements.names.bicycle', 'Bicycle'),
        motorbike: t('elements.names.motorbike', 'Motorbike'),
        scooter: t('elements.names.scooter', 'Scooter'),
        boat: t('elements.names.boat', 'Sailing boat'),
        plane: t('elements.names.plane', 'Plane'),
        helicopter: t('elements.names.helicopter', 'Helicopter'),
        train: t('elements.names.train', 'Train'),
        tree: t('elements.names.tree', 'Tree'),
        pine: t('elements.names.pine', 'Pine tree'),
        palm: t('elements.names.palm', 'Palm tree'),
        bush: t('elements.names.bush', 'Bush'),
        flower: t('elements.names.flower', 'Flower'),
        grass: t('elements.names.grass', 'Grass'),
        rock: t('elements.names.rock', 'Rock'),
        mountain: t('elements.names.mountain', 'Mountain'),
        sun: t('elements.names.sun', 'Sun'),
        moon: t('elements.names.moon', 'Moon'),
        cloud: t('elements.names.cloud', 'Cloud'),
        waves: t('elements.names.waves', 'Waves'),
        house: t('elements.names.house', 'House'),
        flats: t('elements.names.flats', 'Block of flats'),
        skyscraper: t('elements.names.skyscraper', 'Skyscraper'),
        shop: t('elements.names.shop', 'Shop'),
        castle: t('elements.names.castle', 'Castle'),
        church: t('elements.names.church', 'Church'),
        barn: t('elements.names.barn', 'Barn'),
        tent: t('elements.names.tent', 'Tent'),
        lighthouse: t('elements.names.lighthouse', 'Lighthouse'),
        bridge: t('elements.names.bridge', 'Bridge'),
        door: t('elements.names.door', 'Door'),
        window: t('elements.names.window', 'Window'),
        fence: t('elements.names.fence', 'Fence'),
        box: t('elements.names.box', 'Box'),
        suitcase: t('elements.names.suitcase', 'Suitcase'),
        backpack: t('elements.names.backpack', 'Backpack'),
        umbrella: t('elements.names.umbrella', 'Umbrella'),
        book: t('elements.names.book', 'Book'),
        clock: t('elements.names.clock', 'Clock'),
        key: t('elements.names.key', 'Key'),
        ball: t('elements.names.ball', 'Ball'),
        guitar: t('elements.names.guitar', 'Guitar'),
        candle: t('elements.names.candle', 'Candle'),
        campfire: t('elements.names.campfire', 'Campfire'),
        ladder: t('elements.names.ladder', 'Ladder'),
        flag: t('elements.names.flag', 'Flag'),
        gift: t('elements.names.gift', 'Present'),
        bin: t('elements.names.bin', 'Bin'),
        apple: t('elements.names.apple', 'Apple'),
        banana: t('elements.names.banana', 'Banana'),
        bread: t('elements.names.bread', 'Bread'),
        cake: t('elements.names.cake', 'Cake'),
        mug: t('elements.names.mug', 'Mug'),
        wineGlass: t('elements.names.wineGlass', 'Wine glass'),
        bottle: t('elements.names.bottle', 'Bottle'),
        pizza: t('elements.names.pizza', 'Pizza'),
        burger: t('elements.names.burger', 'Burger'),
        bowl: t('elements.names.bowl', 'Bowl'),
        iceCream: t('elements.names.iceCream', 'Ice cream'),
        phone: t('elements.names.phone', 'Phone'),
        laptop: t('elements.names.laptop', 'Laptop'),
        tv: t('elements.names.tv', 'Television'),
        computer: t('elements.names.computer', 'Computer'),
        camera: t('elements.names.camera', 'Camera'),
        clapperboard: t('elements.names.clapperboard', 'Clapperboard'),
        microphone: t('elements.names.microphone', 'Microphone'),
        headphones: t('elements.names.headphones', 'Headphones'),
        filmLight: t('elements.names.filmLight', 'Film light'),
        radio: t('elements.names.radio', 'Radio'),
    }
    return {
        nameOf: (each) =>
            packItems[each.id] ?? names[each.id] ?? each.name ?? each.id,
        groupNameOf: (group) =>
            packGroups[group] ??
            groups[group] ??
            pack?.groups.find((g) => g.id === group)?.name ??
            group,
    }
}

/** An element as it looks, in the colour of the text around it. */
export function ElementPreview({ def }: { def: ElementDef }) {
    const pad = Math.max(def.w, def.h) * 0.06
    return (
        <svg
            aria-hidden
            viewBox={`${-pad} ${-pad} ${def.w + pad * 2} ${def.h + pad * 2}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={Math.max(def.w, def.h) * 0.035}
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d={def.d} />
            {def.fill && (
                <path d={def.fill} fill="currentColor" stroke="none" />
            )}
        </svg>
    )
}

/** The pack's drawings to put in the frame, with a search: a tile per
 *  group (on request), opening its drawings; a search finds them in every
 *  group. Clicking one places it; dragging one onto the drawing places it where
 *  it's let go. The pack loads the first time it's opened. With `picked`
 *  (the shot's Sketch and pose), a click picks one instead, outlined, and a
 *  button elsewhere places it (on request). */
export function ElementsPanel({
    onPlace,
    picked,
    className,
}: {
    /** Its id in the library, and its name. */
    onPlace: (ref: string, name: string) => void
    /** The one picked, outlined; `null` with none. */
    picked?: string | null
    className?: string
}) {
    const { t } = useTranslation('draw')
    return (
        <div className={className ?? 'flex min-h-0 flex-col gap-2'}>
            <Suspense
                fallback={
                    <div className="flex flex-1 flex-col items-center justify-center gap-3 p-4">
                        <LoadingElements />
                        <p className="m-0 text-center text-body text-text-muted">
                            {t('elements.loading', 'Loading elements')}
                        </p>
                    </div>
                }
            >
                <ElementsLibrary onPlace={onPlace} picked={picked} />
            </Suspense>
        </div>
    )
}

/** What shows while the pack loads, in turn: drawings already in the app. */
const LOADING_SHOWS = ['chair', 'car', 'tree', 'house', 'lamp', 'boat']
    .map(elementById)
    .filter((each): each is ElementDef => Boolean(each))

/** While the pack loads, one drawing after another, round and round; with
 *  less motion asked for, the first only. */
export function LoadingElements() {
    const reduceMotion = usePrefersReducedMotion()
    const [shown, setShown] = useState(0)
    useEffect(() => {
        if (reduceMotion) return undefined
        const timer = setInterval(
            () => setShown((i) => (i + 1) % LOADING_SHOWS.length),
            700,
        )
        return () => clearInterval(timer)
    }, [reduceMotion])
    const each = LOADING_SHOWS[reduceMotion ? 0 : shown]
    if (!each) return null
    return (
        <span
            key={each.id}
            aria-hidden
            className="inline-flex size-12 text-purple motion-safe:duration-500 motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-75 [&_svg]:size-full"
        >
            <ElementPreview def={each} />
        </span>
    )
}

function ElementsLibrary({
    onPlace,
    picked,
}: {
    onPlace: (ref: string, name: string) => void
    picked?: string | null
}) {
    const { t } = useTranslation('draw')
    // Opened again, it's there already: no wait.
    const loaded = useElementPack()
    const named = usePackNames()
    const pack = loaded && named ? loaded : use(loadElementLibrary())
    const [query, setQuery] = useState('')
    // The group opened from its tile; none shows the tiles.
    const [opened, setOpened] = useState<ElementGroup | null>(null)
    const { nameOf, groupNameOf } = useElementNames()
    // In a side panel, as wide as the other panels' contents (on request: its
    // own inset made it narrower), with no scroll bar.
    const inPanel = use(InSidePanel)
    if (!pack)
        return (
            <p className="m-0 p-4 text-center text-body text-text-muted">
                {t(
                    'elements.notLoaded',
                    "The elements couldn't be loaded. Close this and try again.",
                )}
            </p>
        )
    const found = searchElements(pack.elements, query, nameOf, groupNameOf)
    const onDragStart = (event: DragEvent, ref: string) => {
        event.dataTransfer.setData(ELEMENT_DRAG_TYPE, ref)
        event.dataTransfer.effectAllowed = 'copy'
    }
    const searching = query.trim() !== ''
    const grid = (elements: ElementDef[]) => (
        <ul className="m-0 grid list-none grid-cols-4 gap-1 p-0">
            {elements.map((each) => (
                <li key={each.id}>
                    <PzazIconButton
                        label={nameOf(each)}
                        pressed={
                            picked === undefined
                                ? undefined
                                : picked === each.id
                        }
                        className={cn(
                            'size-16 border border-line bg-paper hover:border-purple hover:bg-paper aria-pressed:bg-paper [&_svg]:size-12',
                            picked === each.id && 'border-purple',
                        )}
                        draggable
                        onDragStart={(event) => onDragStart(event, each.id)}
                        onClick={() => onPlace(each.id, nameOf(each))}
                    >
                        <ElementPreview def={each} />
                    </PzazIconButton>
                </li>
            ))}
        </ul>
    )
    const groupList = () => (
        <>
            {found.length === 0 && (
                <p className="m-0 py-4 text-center text-body text-text-muted">
                    {t('elements.none', 'No elements match')}
                </p>
            )}
            {pack.groups.map(({ id: group }) => {
                const inGroup = found.filter((e) => e.group === group)
                if (!inGroup.length) return null
                return (
                    <section key={group} aria-label={groupNameOf(group)}>
                        <h3 className="m-0 pb-1 text-small-strong text-text-muted">
                            {groupNameOf(group)}
                        </h3>
                        {grid(inGroup)}
                    </section>
                )
            })}
        </>
    )
    const openedGroup = () => {
        const group = opened ?? ''
        return (
            <section
                aria-label={groupNameOf(group)}
                className="flex flex-col gap-2"
            >
                <div className="flex items-center gap-1">
                    <PzazButton
                        variant="link"
                        size="small"
                        onClick={() => setOpened(null)}
                    >
                        <CaretLeftIcon aria-hidden />
                        {t('elements.allGroups', 'All elements')}
                    </PzazButton>
                </div>
                <h3 className="m-0 text-small-strong text-text-muted">
                    {groupNameOf(group)}
                </h3>
                {grid(pack.elements.filter((e) => e.group === group))}
            </section>
        )
    }
    // A tile per group: its first drawings and its name.
    const tiles = () => (
        <ul className="m-0 grid list-none grid-cols-2 gap-2 p-0">
            {pack.groups.map(({ id: group }) => {
                const inGroup = pack.elements.filter((e) => e.group === group)
                if (!inGroup.length) return null
                return (
                    <li key={group}>
                        <PzazTileButton
                            className="w-full"
                            onClick={() => setOpened(group)}
                        >
                            <span className="flex flex-col gap-2 rounded-lg border border-line bg-paper p-2 hover:border-purple">
                                <span
                                    aria-hidden
                                    className="grid grid-cols-2 gap-1 text-text"
                                >
                                    {inGroup.slice(0, 4).map((each) => (
                                        <span
                                            key={each.id}
                                            className="flex aspect-square items-center justify-center p-1 [&_svg]:size-full"
                                        >
                                            <ElementPreview def={each} />
                                        </span>
                                    ))}
                                </span>
                                <span className="text-small-strong text-text">
                                    {groupNameOf(group)}
                                </span>
                            </span>
                        </PzazTileButton>
                    </li>
                )
            })}
        </ul>
    )
    const content = (
        <div className={cn('flex flex-col gap-3 py-4', !inPanel && 'px-3')}>
            {searching ? groupList() : opened ? openedGroup() : tiles()}
        </div>
    )
    return (
        <>
            <div className={cn(!inPanel && 'px-3 pt-3')}>
                <PzazInput
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    aria-label={t('elements.search', 'Search elements')}
                    placeholder={t('elements.search', 'Search elements')}
                    prefix={<MagnifyingGlassIcon aria-hidden />}
                />
            </div>
            {/* A small fade at its top and bottom, as the other side
                panels' lists (on request); the content's padding keeps the
                first and last tiles clear of it at rest. */}
            {inPanel ? (
                <div
                    className={cn(
                        'min-h-0 flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
                        SCROLL_FADE_MASK,
                    )}
                >
                    {content}
                </div>
            ) : (
                <PzazScrollArea
                    className={cn('min-h-0 flex-1', SCROLL_FADE_MASK)}
                >
                    {content}
                </PzazScrollArea>
            )}
        </>
    )
}
