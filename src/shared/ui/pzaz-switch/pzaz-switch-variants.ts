import { cn } from '@/shared/lib/utils'

export type PzazSwitchSize = 'large' | 'small'

export type SwitchRootOptions = {
    /**
     * In-track labels: use `overflow-hidden` and skip the extended `::after` hit area
     * so content is not clipped outside the pill.
     */
    slotTrack?: boolean
}

/**
 * Shared Pzaz DS switch styles (Figma `mI9QUrPlj90OtD1s6xmHRu` — large `792:13275`, small `767:2532`).
 * Use `switchVariants.root(size)` / `switchVariants.thumb(size)` and merge `className` at the call site.
 */
export const pzazSwitchVariants = {
    root(size: PzazSwitchSize, opts?: SwitchRootOptions) {
        const slotTrack = opts?.slotTrack === true
        return cn(
            'peer relative inline-flex shrink-0 cursor-pointer items-center justify-start align-middle rounded-full border-[0.5px] border-solid border-purple-soft transition-[background-color,box-shadow,color] duration-200 outline-none',
            slotTrack
                ? 'overflow-hidden'
                : 'after:absolute after:-inset-x-3 after:-inset-y-2',
            // Solid light purple when on (on request), solid grey when off (white thumb).
            'data-[state=unchecked]:border-line data-[state=unchecked]:bg-line data-[state=checked]:bg-purple-soft',
            // Disabled: the same colours, faded.
            'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
            'aria-invalid:border-destructive aria-invalid:ring-1 aria-invalid:ring-destructive/20',
            'dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40',
            size === 'large' &&
                'h-5 min-h-5 w-[37.5px] min-w-[37.5px] hover:shadow-[0px_0px_0px_2.5px_var(--lilac)] focus-visible:shadow-[0px_0px_0px_2.5px_var(--lilac)]',
            size === 'small' &&
                'h-4 min-h-4 w-[30px] min-w-[30px] hover:shadow-[0px_0px_0px_2px_var(--lilac)] focus-visible:shadow-[0px_0px_0px_2px_var(--lilac)]',
            'disabled:hover:shadow-none disabled:focus-visible:shadow-none',
        )
    },

    thumb(size: PzazSwitchSize, opts?: SwitchRootOptions) {
        const slotTrack = opts?.slotTrack === true
        return cn(
            'pointer-events-none block rounded-full bg-on-dark ring-0 transition-transform duration-200',
            slotTrack && 'relative z-[1]',
            // Checked offset = inner track width (width minus the 0.5px
            // borders) − thumb − the unchecked gap, so the thumb sits the same
            // distance from either end.
            size === 'large' && [
                'size-[17.5px] translate-x-[1.25px] shadow-[0px_0px_5px_-1.25px_var(--knob-shadow)]',
                'data-[state=checked]:translate-x-[17.75px]',
            ],
            size === 'small' && [
                'size-[14px] translate-x-px shadow-[0px_0px_4px_-1px_var(--knob-shadow)]',
                'data-[state=checked]:translate-x-[14px]',
            ],
        )
    },
}
