import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { App } from './App'

const BRUSH_NAMES = [
    'Graphite pencil',
    'Sketch pencil',
    'Round paintbrush',
    'Fineliner',
    'Fountain pen',
    'Felt-tip marker',
    'Bevel eraser',
]

const brushes = () => screen.getByRole('toolbar', { name: 'Brushes' })
const brush = (name: string) =>
    within(brushes()).getByRole('button', { name: new RegExp(`^${name}`) })
const button = (name: string) => screen.getByRole('button', { name })

/** A line across the frame, as a pen would draw it. */
function drawLine() {
    const frame = screen.getByLabelText('The frame, to draw on')
    fireEvent.pointerDown(frame, { clientX: 10, clientY: 10 })
    fireEvent.pointerMove(frame, { clientX: 40, clientY: 30 })
    fireEvent.pointerUp(frame)
}

describe('Drawio', () => {
    it('opens straight on the drawing screen, called Drawio', () => {
        render(<App />)

        expect(
            screen.getByRole('region', { name: 'Drawio' }),
        ).toBeInTheDocument()
        expect(
            screen.getByRole('heading', { level: 1, name: 'Drawio' }),
        ).toBeInTheDocument()
        expect(
            screen.getByLabelText('The frame, to draw on'),
        ).toBeInTheDocument()
    })

    it('has nothing of Pzaz: no way back, no shot buttons, no links or sign-in', () => {
        const { container } = render(<App />)

        expect(screen.queryByRole('button', { name: 'Back' })).toBeNull()
        expect(screen.queryByRole('button', { name: 'Cancel' })).toBeNull()
        expect(
            screen.queryByRole('button', { name: 'Use as shot picture' }),
        ).toBeNull()
        expect(screen.queryByRole('navigation')).toBeNull()
        expect(screen.queryByRole('link')).toBeNull()
        expect(screen.queryByText(/sign in|log in/i)).toBeNull()
        expect(container.textContent).not.toMatch(/pzaz/i)
    })

    it('has the seven brushes, the fineliner in use', () => {
        render(<App />)

        const buttons = within(brushes()).getAllByRole('button')
        expect(buttons.map((b) => b.getAttribute('aria-label'))).toEqual(
            BRUSH_NAMES,
        )
        expect(brush('Fineliner')).toHaveAttribute('aria-pressed', 'true')
    })

    it('has the colours, black to start with', async () => {
        const user = userEvent.setup()
        render(<App />)
        await user.click(brush('Fineliner'))
        const settings = within(
            screen.getByRole('region', { name: 'Brush settings' }),
        )

        for (const colour of ['Black', 'Grey', 'Red', 'Blue', 'Green'])
            expect(
                settings.getByRole('radio', { name: colour }),
            ).toBeInTheDocument()
        expect(settings.getByRole('radio', { name: 'Black' })).toHaveAttribute(
            'aria-checked',
            'true',
        )
    })

    it('has the layers', () => {
        render(<App />)

        expect(
            screen.getByRole('complementary', { name: 'Layers' }),
        ).toBeInTheDocument()
    })

    it('undoes and redoes a line drawn', () => {
        render(<App />)
        expect(button('Undo')).toBeDisabled()

        drawLine()
        expect(button('Undo')).toBeEnabled()
        fireEvent.click(button('Undo'))
        expect(button('Redo')).toBeEnabled()
        fireEvent.click(button('Redo'))
        expect(button('Undo')).toBeEnabled()
    })
})
