import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import {
    ArrowClockwiseIcon,
    ArrowCounterClockwiseIcon,
    ArrowsClockwiseIcon,
    ArrowsCounterClockwiseIcon,
    CornersOutIcon,
    DownloadSimpleIcon,
    EyeIcon,
    EyeSlashIcon,
    FlipHorizontalIcon,
    MagnifyingGlassMinusIcon,
    MagnifyingGlassPlusIcon,
    SidebarSimpleIcon,
} from '@phosphor-icons/react'

import { PzazMenuRow } from '@/shared/ui'

import { useSketchGuides } from '../../model/sketchGuides'

type Row = {
    title: string
    icon: ReactNode
    onClick: () => void
    disabled?: boolean
    /** The key that does the same, at the row's end. */
    shortcut?: string
    /** Shown or hidden, at the row's end: the eye, as the shot page's. */
    shown?: boolean
}

/** On or off, at a row's end: the shot page's Options' eye. */
function EyeMark({ shown }: { shown: boolean }) {
    return shown ? (
        <EyeIcon aria-hidden className="size-5 text-purple" />
    ) : (
        <EyeSlashIcon aria-hidden className="size-5 text-text-muted" />
    )
}

/** A group of rows under its title, as the shot page's Options
 *  (`ShotOptionsList`): rows on a light purple card. */
function Group({ title, rows }: { title: string; rows: Row[] }) {
    return (
        <section aria-label={title} className="flex flex-col gap-2">
            <h3 className="m-0 px-1 text-body-strong text-text">{title}</h3>
            <div className="flex flex-col gap-0.5 rounded-xl bg-paper p-1">
                {rows.map((row) => (
                    <PzazMenuRow
                        key={row.title}
                        icon={row.icon}
                        label={row.title}
                        disabled={row.disabled}
                        aria-pressed={row.shown}
                        onClick={row.onClick}
                        className="h-10 rounded-lg text-body"
                        trailing={
                            row.shown !== undefined ? (
                                <EyeMark shown={row.shown} />
                            ) : (
                                row.shortcut && (
                                    <span className="text-body text-text">
                                        {row.shortcut}
                                    </span>
                                )
                            )
                        }
                    />
                ))}
            </div>
        </section>
    )
}

/**
 * The drawing's Options, opened from the panel's Options tab in place of
 * the option tiles: what's needed around the drawing. The view (fit, zoom,
 * turn the page), what shows on the frame (the mirror),
 * the drawing (undo, redo, download it as a picture), and hiding the panel,
 * which comes back from its button at the screen's top right.
 */
export function DrawShotOptions({
    onFit,
    onZoomIn,
    onZoomOut,
    onTurn,
    onTurnBack,
    onUndo,
    onRedo,
    canUndo,
    canRedo,
    onDownload,
    downloading,
    onHidePanel,
}: {
    onFit: () => void
    onZoomIn: () => void
    onZoomOut: () => void
    onTurn: () => void
    onTurnBack: () => void
    onUndo: () => void
    onRedo: () => void
    canUndo: boolean
    canRedo: boolean
    onDownload: () => void
    /** The picture is being made: Download waits. */
    downloading: boolean
    onHidePanel: () => void
}) {
    const { t } = useTranslation('draw')
    const guides = useSketchGuides((state) => state.guides)
    const toggle = useSketchGuides((state) => state.toggle)
    const frame: Row[] = [
        {
            title: t('drawShot.settings.mirror', 'Mirror the drawing'),
            icon: <FlipHorizontalIcon />,
            onClick: () => toggle('mirror', !guides.mirror),
            shown: guides.mirror,
        },
    ]
    return (
        <div className="flex flex-col gap-4 p-4">
            <Group
                title={t('drawShot.settings.view', 'View')}
                rows={[
                    {
                        title: t('drawShot.settings.fit', 'Fit the frame'),
                        icon: <CornersOutIcon />,
                        onClick: onFit,
                        shortcut: '0',
                    },
                    {
                        title: t('drawShot.settings.zoomIn', 'Zoom in'),
                        icon: <MagnifyingGlassPlusIcon />,
                        onClick: onZoomIn,
                        shortcut: '+',
                    },
                    {
                        title: t('drawShot.settings.zoomOut', 'Zoom out'),
                        icon: <MagnifyingGlassMinusIcon />,
                        onClick: onZoomOut,
                        shortcut: '-',
                    },
                    {
                        title: t('drawShot.settings.turn', 'Turn the page'),
                        icon: <ArrowsClockwiseIcon />,
                        onClick: onTurn,
                        shortcut: 'R',
                    },
                    {
                        title: t('drawShot.settings.turnBack', 'Turn it back'),
                        icon: <ArrowsCounterClockwiseIcon />,
                        onClick: onTurnBack,
                        shortcut: '⇧R',
                    },
                ]}
            />
            <Group
                title={t('drawShot.settings.frame', 'On the frame')}
                rows={frame}
            />
            <Group
                title={t('drawShot.settings.drawing', 'Drawing')}
                rows={[
                    {
                        title: t('drawShot.undo', 'Undo'),
                        icon: <ArrowCounterClockwiseIcon />,
                        onClick: onUndo,
                        disabled: !canUndo,
                        shortcut: '⌘Z',
                    },
                    {
                        title: t('drawShot.redo', 'Redo'),
                        icon: <ArrowClockwiseIcon />,
                        onClick: onRedo,
                        disabled: !canRedo,
                        shortcut: '⇧⌘Z',
                    },
                    {
                        title: t(
                            'drawShot.settings.download',
                            'Download as a picture',
                        ),
                        icon: <DownloadSimpleIcon />,
                        onClick: onDownload,
                        disabled: downloading,
                    },
                ]}
            />
            <Group
                title={t('drawShot.settings.panel', 'Panel')}
                rows={[
                    {
                        title: t(
                            'drawShot.settings.hidePanel',
                            'Hide the panel',
                        ),
                        icon: <SidebarSimpleIcon />,
                        onClick: onHidePanel,
                        shown: true,
                    },
                ]}
            />
        </div>
    )
}
