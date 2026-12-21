import { cn } from '@/shared/lib/utils'

export type PzazCheckboxSize = 'large' | 'small'

/**
 * Pzaz Design System checkbox — Figma (`mI9QUrPlj90OtD1s6xmHRu`):
 * large `792:13357`, small `767:2484`.
 */
const focusHoverHalo =
    'hover:shadow-[0px_0px_0px_2.5px_var(--lilac)] focus-visible:shadow-[0px_0px_0px_2.5px_var(--lilac)]'

export const pzazCheckboxVariants = {
    root(size: PzazCheckboxSize) {
        return cn(
            'group/checkbox peer relative isolate inline-flex shrink-0 items-center justify-center overflow-hidden border border-solid border-purple bg-white p-0 leading-none outline-none box-border',
            'transition-[background-color,border-color,box-shadow] duration-200',
            'after:pointer-events-none after:absolute after:-inset-x-3 after:-inset-y-2 after:content-[""]',
            size === 'large' && 'size-5 min-h-5 min-w-5 rounded-sm',
            size === 'small' && 'size-4 min-h-4 min-w-4 rounded-xs',
            focusHoverHalo,
            'disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-subtle disabled:bg-paper disabled:hover:shadow-none disabled:focus-visible:shadow-none',
            'disabled:data-[state=checked]:border-subtle disabled:data-[state=checked]:bg-subtle disabled:data-[state=checked]:text-white',
            'disabled:data-[state=indeterminate]:border-subtle disabled:data-[state=indeterminate]:bg-subtle disabled:data-[state=indeterminate]:text-white',
            'dark:bg-line/80 dark:disabled:bg-line/60',
            'data-[state=checked]:border-purple data-[state=checked]:bg-purple data-[state=checked]:text-white',
            'data-[state=indeterminate]:border-purple data-[state=indeterminate]:bg-purple data-[state=indeterminate]:text-white',
            'group-has-disabled/field:opacity-50',
            'aria-invalid:border-destructive aria-invalid:shadow-none aria-invalid:ring-[3px] aria-invalid:ring-destructive/20',
            'dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40',
        )
    },

    indicator(size: PzazCheckboxSize) {
        return cn(
            'grid place-content-center text-current transition-none',
            size === 'large' && '[&>svg]:size-3',
            size === 'small' && '[&>svg]:size-2.5',
        )
    },
}
