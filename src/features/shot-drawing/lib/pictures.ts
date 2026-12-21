import { downloadPdf } from '@/shared/pdf/downloadPdf'

import { imageStore, renderPanelCanvas } from '../engine/strokes'
import { isPackRef, loadElementPack } from '../model/elements'
import { frameSize } from '../model/model'
import { textFont } from '../model/textStyle'
import type { Aspect, Panel } from '../model/types'

// A reopened drawing's pictures, the element pack's drawings and Text design's
// fonts may still be loading. One that can't be read isn't on the canvas
// either (a font that can't: the text in the page's).
const picturesLoaded = (panel: Panel) => {
    const strokes = panel.layers.flatMap((layer) => layer.strokes)
    return Promise.allSettled([
        ...strokes
            .filter((stroke) => stroke.t === 'image')
            .map((stroke) => imageStore.get(stroke.src).decode()),
        ...(strokes.some(
            (stroke) => stroke.t === 'element' && isPackRef(stroke.ref),
        )
            ? [loadElementPack()]
            : []),
        ...strokes
            .filter((stroke) => stroke.t === 'text' && stroke.font)
            .map((stroke) => document.fonts?.load(textFont(stroke))),
    ])
}

/** A panel's frame as a PNG file. */
export async function panelPicture(
    panel: Panel,
    aspect: Aspect,
    fileName: string,
): Promise<File> {
    await picturesLoaded(panel)
    const canvas = renderPanelCanvas(panel, aspect, frameSize(aspect).w)
    const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, 'image/png'),
    )
    if (!blob) throw new Error("The panel couldn't be made into a picture")
    return new File([blob], fileName, { type: 'image/png' })
}

// The long side of a picture with a drawing over it, at most: what a render
// reads well, and no bigger to hold in the browser.
const OVER_PICTURE_MAX_SIDE = 2048

/** A panel's strokes drawn over `picture` as the shot page shows them (the
 *  drawing's frame fitted in the picture, centred), as a PNG file at the
 *  picture's shape. */
export async function panelOverPicture(
    panel: Panel,
    aspect: Aspect,
    picture: Blob,
    fileName: string,
): Promise<File> {
    await picturesLoaded(panel)
    const bitmap = await createImageBitmap(picture)
    try {
        const fit = Math.min(
            1,
            OVER_PICTURE_MAX_SIDE / Math.max(bitmap.width, bitmap.height),
        )
        const canvas = document.createElement('canvas')
        canvas.width = Math.max(1, Math.round(bitmap.width * fit))
        canvas.height = Math.max(1, Math.round(bitmap.height * fit))
        const c = canvas.getContext('2d')
        if (!c) throw new Error("The picture couldn't be drawn on")
        c.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
        const frame = frameSize(aspect)
        const scale = Math.min(canvas.width / frame.w, canvas.height / frame.h)
        const drawing = renderPanelCanvas(panel, aspect, frame.w * scale, {
            paper: false,
        })
        c.drawImage(
            drawing,
            (canvas.width - drawing.width) / 2,
            (canvas.height - drawing.height) / 2,
        )
        const blob = await new Promise<Blob | null>((resolve) =>
            canvas.toBlob(resolve, 'image/png'),
        )
        if (!blob) throw new Error("The panel couldn't be made into a picture")
        return new File([blob], fileName, { type: 'image/png' })
    } finally {
        bitmap.close()
    }
}

/** A panel's strokes without the paper, as a see-through PNG (a data URL) to
 *  lay over another picture, `width` wide. */
export async function panelOverlay(
    panel: Panel,
    aspect: Aspect,
    width = frameSize(aspect).w,
): Promise<string> {
    await picturesLoaded(panel)
    return renderPanelCanvas(panel, aspect, width, {
        paper: false,
    }).toDataURL('image/png')
}

/** Saves a panel's frame as a PNG: downloaded in a browser; in the phone
 *  app, the phone offers to share it or keep it (in Files or Photos). Choosing
 *  neither isn't a failure. */
export async function downloadPanel(
    panel: Panel,
    aspect: Aspect,
    fileName: string,
): Promise<void> {
    const file = await panelPicture(panel, aspect, fileName)
    try {
        await downloadPdf(
            new Uint8Array(await file.arrayBuffer()),
            fileName,
            'image/png',
        )
    } catch (error) {
        if (!isCancelled(error)) throw error
    }
}

/** The phone's share sheet was closed without choosing anything. */
function isCancelled(error: unknown): boolean {
    return error instanceof Error && /cancel/i.test(error.message)
}
