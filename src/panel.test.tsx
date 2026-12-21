import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { App } from './App'

const panel = () => screen.getByRole('complementary', { name: 'Layers' })
const tile = (name: string) =>
    within(panel()).getByRole('button', { name, exact: true })
const optionPanel = (name: string) =>
    screen.getByRole('region', { name: `${name} panel` })

/** What only makes sense in a storyboard. */
const STORYBOARD_WORDS = [
    /shot picture/i,
    /previous shot/i,
    /script line/i,
    /storyboard/i,
]

function expectNoStoryboard(container: HTMLElement) {
    for (const words of STORYBOARD_WORDS)
        expect(container.textContent).not.toMatch(words)
    for (const label of container.querySelectorAll('[aria-label]'))
        for (const words of STORYBOARD_WORDS)
            expect(label.getAttribute('aria-label')).not.toMatch(words)
}

describe('The drawing panel', () => {
    it('keeps Brush, Shapes, Text, Guides and Reference', () => {
        render(<App />)

        for (const name of ['Brush', 'Shapes', 'Text', 'Guides', 'Reference'])
            expect(tile(name)).toBeInTheDocument()
    })

    it('has no shot picture under the layers', () => {
        const { container } = render(<App />)

        expect(
            within(panel()).queryByRole('region', { name: 'Shot picture' }),
        ).toBeNull()
        expectNoStoryboard(container)
    })

    it('opens Shapes and Text', async () => {
        const user = userEvent.setup()
        render(<App />)

        await user.click(tile('Shapes'))
        expect(optionPanel('Shapes')).toBeInTheDocument()
        await user.click(tile('Text'))
        expect(optionPanel('Text')).toBeInTheDocument()
    })

    it('has the guides, without the previous shot or the script line', async () => {
        const user = userEvent.setup()
        const { container } = render(<App />)

        await user.click(tile('Guides'))
        const guides = within(optionPanel('Guides'))
        for (const name of [
            'Rule of thirds',
            'Safe frame',
            'Perspective grid',
            'Mirror the drawing',
            'Image reference',
        ])
            expect(guides.getByText(name)).toBeInTheDocument()
        expect(guides.queryByText(/previous shot/i)).toBeNull()
        expect(guides.queryByText(/script line/i)).toBeNull()
        expectNoStoryboard(container)
    })

    it('has the reference, a picture to pin', async () => {
        const user = userEvent.setup()
        render(<App />)

        await user.click(tile('Reference'))
        expect(
            within(optionPanel('Reference')).getByText(
                'Pin a photo or a location still beside the canvas to draw from.',
            ),
        ).toBeInTheDocument()
    })

    it('has the view options, and no shot picture or previous shot', async () => {
        const user = userEvent.setup()
        const { container } = render(<App />)

        await user.click(
            within(panel()).getByRole('button', { name: 'Options' }),
        )
        const view = within(screen.getByRole('region', { name: 'View' }))
        for (const name of [
            'Fit the frame',
            'Zoom in',
            'Zoom out',
            'Turn the page',
            'Turn it back',
        ])
            expect(view.getByRole('button', { name: new RegExp(name) })).toBeInTheDocument()
        const frame = within(
            screen.getByRole('region', { name: 'On the frame' }),
        )
        expect(
            frame.getByRole('button', { name: /Mirror the drawing/ }),
        ).toBeInTheDocument()
        expect(frame.getAllByRole('button')).toHaveLength(1)
        expectNoStoryboard(container)
    })

    it('draws on a widescreen frame of its own', () => {
        render(<App />)

        const frame = screen.getByLabelText('The frame, to draw on')
        const canvas = frame.querySelector('canvas')
        expect(canvas).toHaveAttribute('width', '1600')
        expect(canvas).toHaveAttribute('height', '900')
        expect(frame.querySelector('img[data-guide]')).toBeNull()
    })
})
