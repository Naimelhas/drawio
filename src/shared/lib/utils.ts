import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// The text styles of src/index.css. Without this, tailwind-merge takes
// `text-body` for a colour and drops it next to one.
const TEXT_STYLES = [
    'figure',
    'title',
    'section',
    'subsection',
    'body-lg',
    'button-lg',
    'body',
    'body-strong',
    'button',
    'small',
    'small-strong',
    'label',
    'micro-locked',
]

const twMerge = extendTailwindMerge<'text-style'>({
    extend: {
        // The sizes of what keeps its own look (src/test/kept-type.mjs).
        theme: {
            text: [
                'kept-lg',
                'kept-xl',
                'kept-2xl',
                'kept-3xl',
                'kept-4xl',
                'kept-5xl',
                'kept-6xl',
                'kept-7xl',
                'kept-8xl',
            ],
        },
        classGroups: { 'text-style': [{ text: TEXT_STYLES }] },
        conflictingClassGroups: {
            'text-style': ['font-size', 'leading', 'font-weight', 'tracking'],
            'font-size': ['text-style'],
        },
    },
})

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}
