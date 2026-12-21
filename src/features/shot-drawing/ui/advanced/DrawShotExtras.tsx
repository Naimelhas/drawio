import { useId, useRef, useState, type PointerEvent } from 'react'
import { useTranslation } from 'react-i18next'
import {
    ExportIcon,
    TrashIcon,
    XIcon,
} from '@phosphor-icons/react'
import { cn } from '@/shared/lib/utils'
import {
    PzazButton,
    PzazImageUploadPanel,
    Tooltip,
    TooltipContent,
    TooltipTrigger,
    pzazImageUploadFrame,
} from '@/shared/ui'

import type { SketchReference } from './brushes'

/** The longest side a reference picture is kept at: enough to draw from,
 *  and light to save with the sketch. */
const REFERENCE_SIDE = 1600
/** Bigger files aren't read. */
const REFERENCE_MAX_BYTES = 25 * 1024 ** 2

/**
 * A picture file as a data URL to pin beside the frame: made smaller when
 * the browser can (JPEG, at most `REFERENCE_SIDE` along its longest side).
 * Null for what isn't a picture, or is too big.
 */
export async function readReferencePicture(file: File): Promise<string | null> {
    if (!file.type.startsWith('image/') || file.size > REFERENCE_MAX_BYTES)
        return null
    if (typeof createImageBitmap === 'function') {
        try {
            const bitmap = await createImageBitmap(file)
            const k = Math.min(
                1,
                REFERENCE_SIDE / Math.max(bitmap.width, bitmap.height),
            )
            const canvas = document.createElement('canvas')
            canvas.width = Math.max(1, Math.round(bitmap.width * k))
            canvas.height = Math.max(1, Math.round(bitmap.height * k))
            const ctx = canvas.getContext('2d')
            if (ctx) {
                ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
                bitmap.close()
                return canvas.toDataURL('image/jpeg', 0.85)
            }
            bitmap.close()
        } catch {
            // Read as it is, below.
        }
    }
    return new Promise((resolve) => {
        const reader = new FileReader()
        reader.onload = () =>
            resolve(typeof reader.result === 'string' ? reader.result : null)
        reader.onerror = () => resolve(null)
        reader.readAsDataURL(file)
    })
}

/** In the panel: pin a picture beside the frame, to draw from. Never part
 *  of the picture downloaded. */
export function ReferenceSection({
    reference,
    onChange,
}: {
    reference: SketchReference
    onChange: (reference: SketchReference) => void
}) {
    const { t } = useTranslation('draw')
    const id = useId()
    // The upload area: open while there's no picture, as on the shot's
    // reference; the button toggles it.
    const [uploadOpen, setUploadOpen] = useState(!reference.picture)
    const [notRead, setNotRead] = useState(false)
    const pick = async (file: File) => {
        const picture = await readReferencePicture(file)
        setNotRead(!picture)
        if (picture) {
            setUploadOpen(false)
            onChange({ ...reference, picture })
        }
    }
    const uploadHint = uploadOpen
        ? t('drawShot.reference.closeUpload', 'Close')
        : reference.picture
          ? t('drawShot.reference.change', 'Change reference picture')
          : t('drawShot.reference.add', 'Add reference picture')
    return (
        <section
            aria-labelledby={`${id}-title`}
            className="flex flex-col gap-3 border-t border-line px-4 py-3"
        >
            {/* The shot's image reference (`ImageBlock` with its upload
                panel), kept in the sketch instead of on the shot. */}
            <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 flex-col">
                    <h2 id={`${id}-title`} className="m-0 text-body-strong">
                        {t('drawShot.reference.title', 'Reference')}
                    </h2>
                    <p className="m-0 text-small text-text-muted">
                        {t(
                            'drawShot.reference.hint',
                            'Pin a photo or a location still beside the canvas to draw from.',
                        )}
                    </p>
                </div>
                <div className="flex shrink-0 gap-2">
                    {(reference.picture || !uploadOpen) && (
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <PzazButton
                                    variant="outlined"
                                    size="medium"
                                    aria-label={uploadHint}
                                    aria-expanded={uploadOpen}
                                    onClick={() => setUploadOpen((on) => !on)}
                                >
                                    {uploadOpen ? <XIcon /> : <ExportIcon />}
                                </PzazButton>
                            </TooltipTrigger>
                            <TooltipContent className="text-white">
                                {uploadHint}
                            </TooltipContent>
                        </Tooltip>
                    )}
                    {reference.picture && (
                        <PzazButton
                            variant="outlinedDestructive"
                            size="medium"
                            aria-label={t(
                                'drawShot.reference.remove',
                                'Remove the reference picture',
                            )}
                            onClick={() => {
                                setUploadOpen(true)
                                onChange({ scriptLine: reference.scriptLine })
                            }}
                        >
                            <TrashIcon />
                        </PzazButton>
                    )}
                </div>
            </div>
            {(uploadOpen || reference.picture) && (
                <div
                    className={cn('flex flex-col gap-3', pzazImageUploadFrame)}
                >
                    {uploadOpen ? (
                        <PzazImageUploadPanel
                            id={`${id}-upload`}
                            embedded
                            onFile={(file) => void pick(file)}
                        />
                    ) : (
                        <img
                            src={reference.picture}
                            alt={t(
                                'drawShot.reference.preview',
                                'Reference picture, pinned',
                            )}
                            draggable={false}
                            className="max-h-48 w-full rounded-md object-contain"
                        />
                    )}
                </div>
            )}
            {notRead && (
                <p role="alert" className="m-0 text-small text-error">
                    {t(
                        'drawShot.reference.notRead',
                        'That picture couldn’t be pinned. Try another one.',
                    )}
                </p>
            )}
        </section>
    )
}

/** What's pinned, beside the frame (over the drawing area's corner, not on
 *  the frame): the reference picture. Dragged by
 *  hand to wherever it's needed, kept inside the drawing area (until the
 *  screen is closed). */
export function ReferenceCard({ reference }: { reference: SketchReference }) {
    const { t } = useTranslation('draw')
    // How far it's been dragged from its corner, and the drag in progress.
    const [offset, setOffset] = useState({ x: 0, y: 0 })
    const drag = useRef<{
        pointer: number
        from: { x: number; y: number }
        start: { x: number; y: number }
        min: { x: number; y: number }
        max: { x: number; y: number }
    } | null>(null)
    if (!reference.picture) return null
    const startDrag = (event: PointerEvent<HTMLElement>) => {
        if (event.button > 0) return
        const card = event.currentTarget
        const area = card.offsetParent?.getBoundingClientRect()
        if (!area) return
        const box = card.getBoundingClientRect()
        card.setPointerCapture?.(event.pointerId)
        drag.current = {
            pointer: event.pointerId,
            from: { x: event.clientX, y: event.clientY },
            start: offset,
            // The card's box moved by `offset` now: how far it may go
            // each way and stay in the area.
            min: {
                x: offset.x + area.left - box.left,
                y: offset.y + area.top - box.top,
            },
            max: {
                x: offset.x + area.right - box.right,
                y: offset.y + area.bottom - box.bottom,
            },
        }
    }
    const moveDrag = (event: PointerEvent<HTMLElement>) => {
        const d = drag.current
        if (!d || d.pointer !== event.pointerId) return
        const clamp = (n: number, low: number, high: number) =>
            Math.min(Math.max(n, low), Math.max(low, high))
        setOffset({
            x: clamp(d.start.x + event.clientX - d.from.x, d.min.x, d.max.x),
            y: clamp(d.start.y + event.clientY - d.from.y, d.min.y, d.max.y),
        })
    }
    const endDrag = (event: PointerEvent<HTMLElement>) => {
        if (drag.current?.pointer === event.pointerId) drag.current = null
    }
    return (
        <aside
            aria-label={t('drawShot.reference.title', 'Reference')}
            style={{ translate: `${offset.x}px ${offset.y}px` }}
            className="absolute top-8 right-8 flex w-64 cursor-grab touch-none flex-col gap-2 rounded-lg border border-purple-soft bg-white p-2 select-none active:cursor-grabbing"
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
        >
            {reference.picture && (
                <img
                    src={reference.picture}
                    alt={t('drawShot.reference.picture', 'Reference picture')}
                    draggable={false}
                    className="max-h-48 w-full rounded-md object-contain"
                />
            )}
        </aside>
    )
}
