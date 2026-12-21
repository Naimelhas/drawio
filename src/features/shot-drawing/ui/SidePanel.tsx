import {
    createContext,
    use,
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
    type ReactElement,
    type ReactNode,
    type RefObject,
} from 'react'
import { XIcon } from '@phosphor-icons/react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'

import { SCROLL_FADE } from '@/shared/lib/scroll-fade'
import { cn } from '@/shared/lib/utils'
import {
    Popover,
    PopoverAnchor,
    PopoverContent,
    PopoverTrigger,
    PZAZ_SLIDE_OVER,
    PzazIconButton,
    PzazSlideOverButton,
    PzazTileButton,
    usePzazSlideOver,
} from '@/shared/ui'

export const TILE =
    'group flex h-full w-full flex-col gap-2 rounded-xl border border-lilac p-3 transition-colors hover:border-purple hover:bg-paper'
/** The tile or choice picked: outlined purple, as on hover (on request:
 *  it was pink). */
export const PICKED = 'border-purple hover:border-purple'
/** How a panel beside the shot panel comes in: sliding out from under it
 *  to the left as it fades in, 300 ms, eased out (on request: Insert from
 *  design's panel plopped in); Sketch and pose's and Insert from design's
 *  alike. With "reduce motion" on it just appears and goes: no slide, and
 *  the popover's own fade and zoom are switched off too. */
export const SIDE_PANEL_IN =
    'motion-safe:duration-300 motion-safe:ease-out motion-safe:data-[side=left]:slide-in-from-right-8 motion-reduce:animate-none'

/** The panel open left of the shot panel, there being room for one: the
 *  list or tool panels, the settings of what's picked (on request: they
 *  opened over each other there). */
let besideShotPanel: { close: () => void } | null = null

/** Takes the place: the panel there before closes. Gives it back with what
 *  it returns, unless another has taken it since. Outside the hook, so the
 *  compiler leaves the read of the one before as it is. */
function takeBesideShotPanel(close: () => void) {
    const panel = { close }
    const before = besideShotPanel
    besideShotPanel = panel
    before?.close()
    return () => {
        if (besideShotPanel === panel) besideShotPanel = null
    }
}

/** While `open`, the panel holds the place left of the shot panel: the one
 *  there before closes (`close`), the last opened staying. */
export function useBesideShotPanel(open: boolean, close: () => void) {
    const latest = useRef(close)
    useLayoutEffect(() => {
        latest.current = close
    })
    useEffect(() => {
        if (!open) return
        return takeBesideShotPanel(() => latest.current())
    }, [open])
}

/** Inside a side panel: a panel opened from it sits beside it, so it
 *  leaves it open (`useBesideShotPanel` is for the first one). */
export const InSidePanel = createContext(false)

/** A panel beside the shot panel takes the keys itself on opening, not its
 *  first button: that's its X, whose "Close" hint focus showed straight
 *  away (bug fix, on request). Tab still goes on to the X. */
export const focusPanel = (event: Event) => {
    event.preventDefault()
    if (event.currentTarget instanceof HTMLElement)
        event.currentTarget.focus({ preventScroll: true })
}

/** One large tile: an icon, its name and a line under it (as Edit's
 *  modes); the icon moves its own way while the tile is pointed at
 *  (`ICON_HOVER`, on request). */
export function TileFace({
    icon,
    name,
    hint,
    hintClassName = 'text-text-muted',
    hintId,
}: {
    icon: ReactNode
    name: string
    hint: ReactNode
    /** Its line's colour (grey; an option's choice in purple). */
    hintClassName?: string
    /** Its line's id, for a tile it describes (Share's tiles). */
    hintId?: string
}) {
    return (
        <>
            <span aria-hidden className="text-purple [&_svg]:size-6">
                {icon}
            </span>
            <span className="text-body-strong">{name}</span>
            <span id={hintId} className={cn('text-small', hintClassName)}>
                {hint}
            </span>
        </>
    )
}

/** Inside a side panel that shows an option's choices in itself
 *  (`inPlace`): the option open there and where its choices go. */
const InPlace = createContext<{
    open: string | null
    setOpen: (label: string | null) => void
    host: HTMLElement | null
} | null>(null)

/** The panel a side panel opens beside, which its button slides it over:
 *  the shot panel, Slides' side panel, a details panel's card (the first
 *  child of `data-sidebar-seamless`), or the
 *  details panel itself (Script settings, Share, on request: they had no
 *  button). */
function underOf(tile: HTMLElement | null) {
    return (
        tile?.closest('[data-shot-panel]') ??
        tile?.closest('[data-slides-panel]') ??
        // Its card, as the other panels measure it (`PanelRow`).
        tile?.closest('[data-sidebar-seamless]')?.firstElementChild ??
        tile?.closest('[data-details-sidebar]') ??
        null
    )
}

/** Where a side panel's bottom sits: as tall as the shot panel (the card
 *  marked `data-shot-panel`), level with it, and how far the tile is from
 *  the card's left edge (to open beside the card, not over it). */
type Tall = { height: number; drop: number; inset: number }

/** Measures, once the panel is open, how tall it is to be: the tile's
 *  card's height and how far below the tile its bottom is, and how far in
 *  from the card's left the tile is. None without a shot panel around
 *  (the panel keeps its own height, beside the tile). */
function MeasureBeside({
    anchor,
    onMeasure,
    onBeside,
}: {
    anchor: RefObject<HTMLElement | null>
    onMeasure: (tall: Tall | null) => void
    /** Whether there's a panel beside it to slide over (`underOf`). */
    onBeside: (beside: boolean) => void
}) {
    useLayoutEffect(() => {
        onBeside(underOf(anchor.current) != null)
        const tile = anchor.current?.getBoundingClientRect()
        const card = anchor.current
            ?.closest('[data-shot-panel]')
            ?.getBoundingClientRect()
        onMeasure(
            tile && card
                ? {
                      height: card.height,
                      drop: card.bottom - tile.bottom,
                      inset: tile.left - card.left,
                  }
                : null,
        )
    }, [anchor, onMeasure, onBeside])
    return null
}

/**
 * A tile's panel, on the left of the shot panel, as Override style's See
 * all (on request): white, as tall as the shot panel and level with it,
 * with the tile's name and an X to close it at the top. Figure's and
 * Elements' tiles open it (and, while drawing, Line's and Draw's too), the
 * tool's options (Pose, Facing, Assign), and Edit's modes
 * (`ShotCameraModePicker`, anchored on their tiles). On a narrow screen
 * it's no wider than the room there is.
 */
export function SidePanel({
    label,
    title,
    open,
    onOpenChange,
    trigger,
    anchor,
    narrow = false,
    compact = false,
    icon,
    hint,
    inPlace = false,
    pinned,
    onOption,
    stayOpenOutside = false,
    shotPanel = false,
    keepOpenOnEscapeIn,
    keepOpenOnPressIn,
    children,
}: {
    label: string
    /** Its top line in place of *label* (a title with its icon and line). */
    title?: ReactNode
    open: boolean
    onOpenChange: (open: boolean) => void
    /** The tile that opens and closes it... */
    trigger?: ReactElement
    /** ...or what it sits beside, opened by its owner (Edit's modes). */
    anchor?: ReactElement
    /** Half as wide (Figure's short list, on request). */
    narrow?: boolean
    /** As wide as Design's Outfit and Accessories panels, three 104px
     *  cards a row (Edit's Angle, Lens and the like, on request): the cards
     *  (px), plus their two gaps (`gap-2.25`) and the panel's padding
     *  (`p-4`), which both grow with the text on large screens, so the third
     *  card is never cut off. */
    compact?: boolean
    /** With them, its title is the tile's: its icon in purple beside the
     *  name, its line under them (as Insert from design's panel). */
    icon?: ReactNode
    hint?: string
    /** An option tile in it shows its choices here, under what the panel
     *  holds (on request: they replaced it, as another panel), not in a
     *  panel of its own. */
    inPlace?: boolean
    /** Above what scrolls, staying in view whatever opens under it (on
     *  request: Pose's choices scrolled Figure's kinds away). */
    pinned?: ReactNode
    /** `inPlace`: an option's choices opened (its name) or closed (null). */
    onOption?: (label: string | null) => void
    /** A press outside leaves it open, and opening it takes no focus (Edit's
     *  modes work on the big picture). */
    stayOpenOutside?: boolean
    /** Panels its rows open measure against it (`data-shot-panel`), so
     *  they open beside it, not over it. */
    shotPanel?: boolean
    /** Escape pressed in what matches this selector stays there (a rename
     *  box closes, not the panel). */
    keepOpenOnEscapeIn?: string
    /** A press or focus outside it, in what matches this selector, leaves
     *  it open: its own button elsewhere (Split shot into layers' Extract
     *  layers in the shot panel's footer, bug fix: the press closed the
     *  panel first, so the footer rendered the shot instead). */
    keepOpenOnPressIn?: string
    children: ReactNode
}) {
    const { t } = useTranslation('draw')
    const tileRef = useRef<HTMLElement>(null)
    const [tall, setTall] = useState<Tall | null>(null)
    const [beside, setBeside] = useState(false)
    const nested = use(InSidePanel)
    useBesideShotPanel(open && !nested, () => onOpenChange(false))
    // The option shown in it (`inPlace`), and where its choices go.
    const [option, setOption] = useState<string | null>(null)
    const [host, setHost] = useState<HTMLDivElement | null>(null)
    if (!open && option) setOption(null)
    // Slid right, over the panel beside it (its button, on request),
    // covering it; a press outside leaves it slid. Only for a panel beside
    // one (`underOf`), not one opened from another side panel.
    const canSlide = beside && !nested
    const slide = usePzazSlideOver(open && canSlide, () =>
        underOf(tileRef.current)?.getBoundingClientRect(),
    )
    const showOption = (shown: string | null) => {
        setOption(shown)
        onOption?.(shown)
        // Another option's choices start at their top.
        host?.scrollTo?.({ top: 0 })
    }
    return (
        <Popover open={open} onOpenChange={onOpenChange}>
            {anchor ? (
                <PopoverAnchor
                    asChild
                    ref={tileRef as RefObject<HTMLDivElement | null>}
                >
                    {anchor}
                </PopoverAnchor>
            ) : (
                <PopoverTrigger
                    asChild
                    ref={tileRef as RefObject<HTMLButtonElement | null>}
                >
                    {trigger}
                </PopoverTrigger>
            )}
            <PopoverContent
                side="left"
                align={tall ? 'end' : 'start'}
                alignOffset={tall ? -tall.drop : 0}
                // Beside the shot panel, whichever tile opened it (bug fix:
                // a right-hand tile's, as Draw's, covered the panel); its
                // edge just over the shot panel's, as See all's (on request).
                sideOffset={(tall?.inset ?? 0) - 4}
                collisionPadding={8}
                aria-label={label}
                data-shot-panel={shotPanel || undefined}
                {...slide.panelProps}
                style={
                    tall ? { height: tall.height, ...slide.style } : slide.style
                }
                className={cn(
                    'flex max-w-(--radix-popover-content-available-width) flex-col gap-3 rounded-2xl border-0 bg-white p-4 shadow-menu',
                    // Never taller than the screen, and what can't fit
                    // scrolls (bug fix: as tall as a shot panel taller than
                    // the screen, its bottom was out of reach).
                    'max-h-(--radix-popover-content-available-height) overflow-y-auto',
                    SIDE_PANEL_IN,
                    PZAZ_SLIDE_OVER,
                    // No scroll bars in it (on request): it still scrolls.
                    '[scrollbar-width:none] [&_*]:[scrollbar-width:none] [&_*::-webkit-scrollbar]:hidden [&::-webkit-scrollbar]:hidden',
                    narrow
                        ? 'w-48'
                        : compact
                          ? 'w-[calc(312px+--spacing(12.5))]'
                          : 'w-96',
                    !tall && 'h-96',
                )}
                onEscapeKeyDown={
                    keepOpenOnEscapeIn
                        ? (event) => {
                              if (
                                  event.target instanceof Element &&
                                  event.target.closest(keepOpenOnEscapeIn)
                              )
                                  event.preventDefault()
                          }
                        : undefined
                }
                onPointerDownOutside={(event) =>
                    slide.onPointerDownOutside(event)
                }
                onInteractOutside={
                    stayOpenOutside
                        ? (event) => event.preventDefault()
                        : keepOpenOnPressIn
                          ? (event) => {
                                if (
                                    event.target instanceof Element &&
                                    event.target.closest(keepOpenOnPressIn)
                                )
                                    event.preventDefault()
                            }
                          : undefined
                }
                onOpenAutoFocus={
                    stayOpenOutside
                        ? (event) => event.preventDefault()
                        : focusPanel
                }
            >
                <InSidePanel value>
                    <MeasureBeside
                        anchor={tileRef}
                        onMeasure={setTall}
                        onBeside={setBeside}
                    />
                    <div className="flex flex-col gap-1">
                        <div
                            className={cn(
                                'flex justify-between gap-2',
                                title ? 'items-start' : 'items-center',
                            )}
                        >
                            {/* *title* in place of the name (Edit's modes). */}
                            {title ??
                                (icon ? (
                                    <h3 className="m-0 flex items-center gap-2 text-body-strong text-text [&_svg]:size-4">
                                        <span
                                            aria-hidden
                                            className="text-purple"
                                        >
                                            {icon}
                                        </span>
                                        {label}
                                    </h3>
                                ) : (
                                    <p className="m-0 text-body-strong text-text">
                                        {label}
                                    </p>
                                ))}
                            <div className="flex shrink-0 items-center gap-1">
                                {/* Slides it over the shot panel and back
                                    (on request). */}
                                {canSlide && (
                                    <PzazSlideOverButton slide={slide} />
                                )}
                                {/* An X closes it, as Override style's (on request). */}
                                <PzazIconButton
                                    size="small"
                                    label={t('panel.close', 'Close')}
                                    className="shrink-0"
                                    onClick={() => onOpenChange(false)}
                                >
                                    <XIcon />
                                </PzazIconButton>
                            </div>
                        </div>
                        {hint && (
                            <p className="m-0 text-small text-text-muted">
                                {hint}
                            </p>
                        )}
                    </div>
                    {pinned && (
                        <div className="flex max-h-1/2 shrink-0 flex-col">
                            {pinned}
                        </div>
                    )}
                    {inPlace ? (
                        <InPlace
                            // oxlint-disable-next-line react/jsx-no-constructed-context-values -- React Compiler memoizes this
                            value={{ open: option, setOpen: showOption, host }}
                        >
                            {/* The options stay put, never scrolled away; only
                            the choices opened under them scroll (on request:
                            opening Pose or Assign scrolled the options and
                            the row of buttons out of view). */}
                            <div className="flex shrink-0 flex-col gap-3">
                                {children}
                            </div>
                            <div
                                ref={setHost}
                                hidden={option == null}
                                data-testid="in-place-choices"
                                // Room for a row of choices at least: on a short
                                // screen the whole panel scrolls to them.
                                className={cn(
                                    '-mx-4 flex min-h-40 flex-1 flex-col gap-3 overflow-y-auto px-4',
                                    SCROLL_FADE,
                                )}
                            />
                        </InPlace>
                    ) : (
                        // What it holds scrolls under its title, fading
                        // softly at the top and bottom (on request), the
                        // title and X staying in view. As wide as the panel,
                        // so rows reaching its edges aren't cut off.
                        <div
                            className={cn(
                                '-mx-4 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4',
                                SCROLL_FADE,
                            )}
                        >
                            {children}
                        </div>
                    )}
                </InSidePanel>
            </PopoverContent>
        </Popover>
    )
}

/**
 * A tool's option as a large tile, as Design's face tiles (on request: it
 * was a dropdown): its icon, its name and what it has (purple; grey when
 * *unset*). A click opens every choice in the side panel (`SidePanel`),
 * or under the options of the panel it's in when that shows them itself
 * (`inPlace`); *children* gets `close`, for a pick to close it.
 */
export function OptionTile({
    icon,
    name,
    value,
    unset = false,
    panelLabel = name,
    children,
}: {
    icon: ReactNode
    name: string
    value: string
    unset?: boolean
    /** The panel's title and the tile's own name for a screen reader. */
    panelLabel?: string
    children: (close: () => void) => ReactNode
}) {
    const [open, setOpen] = useState(false)
    // In a panel showing its options' choices itself: they open under the
    // options, the tile outlined (clicked again or a pick closes them).
    const inPlace = use(InPlace)
    if (inPlace) {
        const shown = inPlace.open === panelLabel
        return (
            <>
                <PzazTileButton
                    aria-label={`${panelLabel}: ${value}`}
                    aria-expanded={shown}
                    onClick={() => inPlace.setOpen(shown ? null : panelLabel)}
                    className={cn(TILE, shown && PICKED)}
                >
                    <TileFace
                        icon={icon}
                        name={name}
                        hint={value}
                        hintClassName={
                            unset ? 'text-text-muted' : 'text-purple'
                        }
                    />
                </PzazTileButton>
                {shown &&
                    inPlace.host &&
                    createPortal(
                        // In their own scroll under the options, at its top.
                        <div className="flex flex-col gap-3">
                            {children(() => inPlace.setOpen(null))}
                        </div>,
                        inPlace.host,
                    )}
            </>
        )
    }
    return (
        <SidePanel
            label={panelLabel}
            open={open}
            onOpenChange={setOpen}
            trigger={
                <PzazTileButton
                    aria-label={`${panelLabel}: ${value}`}
                    aria-haspopup="dialog"
                    aria-pressed={open}
                    className={cn(TILE, open && PICKED)}
                >
                    <TileFace
                        icon={icon}
                        name={name}
                        hint={value}
                        hintClassName={
                            unset ? 'text-text-muted' : 'text-purple'
                        }
                    />
                </PzazTileButton>
            }
        >
            <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto">
                {children(() => setOpen(false))}
            </div>
        </SidePanel>
    )
}

/** A side panel's choices, three across. */
export function ChoiceGrid({
    label,
    children,
}: {
    label: string
    children: ReactNode
}) {
    return (
        <ul
            aria-label={label}
            className="m-0 grid list-none grid-cols-3 gap-2 p-0"
        >
            {children}
        </ul>
    )
}

/** One choice in a side panel: its picture over its name, outlined purple
 *  while it's the one chosen. *tall*: a standing picture (a character's,
 *  on request), not a square. */
export function ChoiceTile({
    picture,
    name,
    chosen,
    tall = false,
    onChoose,
}: {
    picture: ReactNode
    name: string
    chosen: boolean
    tall?: boolean
    onChoose: () => void
}) {
    return (
        <li>
            <PzazTileButton
                aria-pressed={chosen}
                onClick={onChoose}
                className={cn(
                    'flex h-full w-full flex-col items-center gap-1 rounded-lg border border-lilac p-1.5 text-small text-text transition-colors hover:border-purple hover:bg-paper',
                    chosen && PICKED,
                )}
            >
                <span
                    aria-hidden
                    className={cn(
                        'flex w-full items-center justify-center overflow-hidden rounded-md bg-paper text-purple',
                        tall ? 'aspect-3/4' : 'aspect-square p-2',
                    )}
                >
                    {picture}
                </span>
                <span className="text-center">{name}</span>
            </PzazTileButton>
        </li>
    )
}
