import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { App } from './App'
import { pictureFileName } from './features/shot-drawing/ui/advanced/DrawShotScreen'

// The browser's storage, here in memory (the test browser has none).
const kept = vi.hoisted(() => ({
    drawing: null as { version: number; sketch: unknown } | null,
}))
vi.mock('./entities/shot-drawing/keptDrawing', () => ({
    canKeepDrawings: () => true,
    readKeptDrawing: async () => kept.drawing,
    keepDrawing: async (drawing: { version: number; sketch: unknown }) => {
        kept.drawing = structuredClone(drawing)
    },
}))

type KeptLayer = { strokes: unknown[] }
const keptStrokes = () =>
    (kept.drawing?.sketch as { layers: KeptLayer[] } | undefined)?.layers
        .flatMap((layer) => layer.strokes).length ?? 0

const frame = () => screen.findByLabelText('The frame, to draw on')

/** A line across the frame, as a pen would draw it. */
async function drawLine() {
    const on = await frame()
    fireEvent.pointerDown(on, { clientX: 10, clientY: 10 })
    fireEvent.pointerMove(on, { clientX: 40, clientY: 30 })
    fireEvent.pointerUp(on)
}

beforeEach(() => {
    kept.drawing = null
})

afterEach(() => {
    vi.restoreAllMocks()
})

describe('Keeping the drawing', () => {
    it('keeps a line drawn, there again on the next visit', async () => {
        const first = render(<App />)
        await drawLine()
        await waitFor(() => expect(keptStrokes()).toBe(1), { timeout: 3000 })
        first.unmount()

        render(<App />)
        await frame()
        await drawLine()
        // Drawn on the one kept: two lines now.
        await waitFor(() => expect(keptStrokes()).toBe(2), { timeout: 3000 })
        expect(kept.drawing?.version).toBe(2)
    })

    it('keeps the last line when the page closes before the pause', async () => {
        render(<App />)
        await drawLine()
        expect(keptStrokes()).toBe(0)

        await act(async () => {
            window.dispatchEvent(new Event('pagehide'))
        })
        await waitFor(() => expect(keptStrokes()).toBe(1))
    })
})

describe('Downloading the drawing', () => {
    it('names the picture after the day', () => {
        expect(pictureFileName(new Date(2026, 11, 21))).toBe(
            'drawio-2026-12-21.png',
        )
        expect(pictureFileName(new Date(2027, 0, 5))).toBe(
            'drawio-2027-01-05.png',
        )
    })

    it('saves the drawing to the computer as a PNG', async () => {
        render(<App />)
        await frame()
        // The picture's canvas paints nothing, and gives a PNG.
        vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
            fillRect: () => {},
            drawImage: () => {},
        } as unknown as CanvasRenderingContext2D)
        vi.spyOn(HTMLCanvasElement.prototype, 'toBlob').mockImplementation(
            (done) => done(new Blob(['png'], { type: 'image/png' })),
        )
        const made = vi
            .spyOn(URL, 'createObjectURL')
            .mockReturnValue('blob:drawing')
        const names: string[] = []
        vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(
            function (this: HTMLAnchorElement) {
                names.push(this.download)
            },
        )
        render(<App />)
        await frame()

        fireEvent.click(screen.getByRole('button', { name: 'Download' }))

        await waitFor(() => expect(names).toHaveLength(1))
        expect(names[0]).toMatch(/^drawio-\d{4}-\d{2}-\d{2}\.png$/)
        expect((made.mock.calls[0][0] as Blob).type).toBe('image/png')
        expect(screen.queryByText(/couldn’t be made/)).toBeNull()
    })

    it('says so when the picture couldn’t be made', async () => {
        render(<App />)
        await frame()
        vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
            null,
        )

        fireEvent.click(screen.getByRole('button', { name: 'Download' }))

        expect(
            await screen.findByText('The picture couldn’t be made. Try again.'),
        ).toBeInTheDocument()
    })
})
