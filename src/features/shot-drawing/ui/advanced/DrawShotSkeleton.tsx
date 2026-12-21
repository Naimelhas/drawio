import { useTranslation } from 'react-i18next'

import { PzazSkeleton } from '@/shared/ui'

/** The option tiles on the right, as many as the panel shows. */
const TILES = 5

/**
 * Draw a shot while it opens (its code, then the shot's sketch): the
 * screen's shape in soft purple blocks, on request, in place of a line of
 * text. The frame in the middle, the three bars along the bottom (the view,
 * the brushes, undo and redo), and the panel on the right with its title,
 * the option tiles, the folded layers and the two buttons at its foot.
 * Kept out of the screen's own code, so it shows while that loads.
 */
export function DrawShotSkeleton() {
    const { t } = useTranslation('draw')
    return (
        <section
            aria-label={t('drawShot.title', 'Drawio')}
            aria-busy
            // As the screen itself: the whole window.
            className="absolute inset-0 z-50 flex flex-col bg-paper"
        >
            <p role="status" className="sr-only">
                {t('drawShot.opening', 'Opening the sketch…')}
            </p>
            <div className="flex min-h-0 flex-1">
                <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex min-h-0 flex-1 items-center justify-center p-6">
                        <PzazSkeleton className="aspect-video max-h-full w-full max-w-5xl rounded-2xl" />
                    </div>
                    <div className="flex items-end justify-between gap-4 px-6 pb-6">
                        <PzazSkeleton className="h-16 w-40 rounded-2xl" />
                        <PzazSkeleton className="h-16 w-96 max-w-full rounded-2xl" />
                        <PzazSkeleton className="h-16 w-24 rounded-2xl" />
                    </div>
                </div>
                <div className="flex h-full w-[450px] max-w-full shrink-0 flex-col bg-paper p-2">
                    <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden rounded-2xl border border-lilac bg-white px-4 py-3">
                        <div className="flex items-center gap-2">
                            <PzazSkeleton className="size-8 rounded-full" />
                            <PzazSkeleton className="h-5 w-32" />
                            <PzazSkeleton className="ml-auto h-8 w-24 rounded-lg" />
                        </div>
                        <div className="flex flex-col gap-3">
                            {Array.from({ length: TILES }, (_, index) => (
                                <PzazSkeleton
                                    key={index}
                                    className="h-24 w-full rounded-xl"
                                />
                            ))}
                        </div>
                        <PzazSkeleton className="mt-auto h-12 w-full rounded-xl" />
                        <div className="flex flex-col gap-2 pb-2">
                            <PzazSkeleton className="h-10 w-full rounded-full" />
                            <PzazSkeleton className="h-10 w-full rounded-full" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
