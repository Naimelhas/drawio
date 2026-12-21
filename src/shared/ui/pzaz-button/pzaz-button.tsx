import { cva, type VariantProps } from 'class-variance-authority'
import { type ButtonHTMLAttributes, forwardRef, type ReactNode } from 'react'
import { Slot } from 'radix-ui'

import { cn } from '@/shared/lib/utils'

import {
    PzazCreditBlocked,
    PzazCreditCost,
    type CreditState,
} from '../pzaz-credit-cost/pzaz-credit-cost'
import {
    HypnoAiIconsButtonIcon,
    HypnoAiTextButtonIcon,
} from './hypno-eye-ai-icon'

/**
 * PNG on an overlay; default fill transparent. No `border` here: with
 * `border-transparent`, hover `bg-*` still paints the border box, so the purple
 * would fill the 1px ring and the control looks ~1px larger than the image state.
 */

const buttonVariants = cva(
    'group relative inline-flex shrink-0 items-center justify-center cursor-pointer font-sans transition-[background-image,background-color,color,border-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:[&_img]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
    {
        variants: {
            variant: {
                primary:
                    'border border-transparent bg-primary text-primary-foreground hover:bg-purple-soft disabled:border-transparent disabled:bg-paper disabled:text-subtle disabled:hover:bg-line',
                primaryDestructive:
                    'border border-transparent bg-destructive text-primary-foreground hover:bg-[color-mix(in_srgb,var(--error)_80%,transparent)] disabled:border-transparent disabled:bg-paper disabled:text-subtle disabled:hover:bg-line',
                outlined:
                    'border border-primary bg-white text-primary hover:border-primary hover:bg-primary hover:text-primary-foreground disabled:border-line disabled:bg-paper disabled:text-subtle disabled:hover:border-line disabled:hover:bg-line disabled:hover:text-subtle',
                outlinedDestructive:
                    'border border-destructive bg-white text-destructive hover:border-destructive hover:bg-destructive hover:text-primary-foreground disabled:border-line disabled:bg-paper disabled:text-subtle disabled:hover:border-line disabled:hover:bg-line disabled:hover:text-subtle',
                link: 'border border-transparent bg-transparent text-primary hover:text-purple-soft disabled:pointer-events-auto disabled:text-subtle disabled:hover:text-accent-dark-300',
                secondary:
                    'border border-transparent bg-paper text-primary hover:bg-line disabled:text-subtle disabled:hover:bg-line',
                linkDestructive:
                    'border border-transparent bg-transparent text-error hover:text-error/80 disabled:pointer-events-auto disabled:text-subtle disabled:hover:text-accent-dark-300',
                // Design-system "Pzaz hypno" AI button: the one style for every
                // AI action (Render, Rerender, Generate…) — pink gradient
                // pill, spiral icon, white label.
                hypnoAi:
                    'border border-transparent bg-[linear-gradient(90deg,var(--hypno-ai-from)_0%,var(--hypno-ai-to)_100%)] text-on-dark hover:bg-[linear-gradient(90deg,var(--hypno-ai-from)_-38.03%,var(--hypno-ai-to)_0%)] disabled:border-transparent disabled:opacity-40',
                hypnoAiIcons:
                    'border border-transparent bg-[linear-gradient(90deg,var(--hypno-ai-from)_0%,var(--hypno-ai-to)_100%)] text-on-dark hover:bg-[linear-gradient(90deg,var(--hypno-ai-from)_-38.03%,var(--hypno-ai-to)_0%)] disabled:border-transparent disabled:opacity-40',
                onboarding:
                    'border border-transparent bg-[linear-gradient(90deg,var(--pink-strong)_0%,var(--pink)_100%)] text-primary-foreground hover:bg-[linear-gradient(90deg,var(--pink-strong)_-38.03%,var(--pink)_0%)] disabled:border-transparent disabled:opacity-30',
                onboardingOutlined:
                    'border-2 border-pink-strong bg-white text-pink-strong hover:border-transparent hover:bg-[linear-gradient(90deg,var(--pink-strong)_0%,var(--pink)_100%)] hover:text-primary-foreground disabled:opacity-30',
                // The onboarding card's flat pair: the one pink action and
                // the outline beside it.
                accent: 'border border-transparent bg-onb-accent text-on-dark hover:bg-[color-mix(in_srgb,var(--onb-accent)_85%,var(--dark-surface))] disabled:opacity-40',
                quiet: 'border border-onb-line bg-onb-card text-onb-ink hover:border-onb-ink disabled:opacity-40',
            },
            size: {
                large: 'h-[45px] gap-2.5 rounded-md px-3 py-[5px] text-button-lg [&_svg]:size-6',
                medium: 'h-[35px] gap-2 rounded-sm px-2.5 py-[5px] text-button [&_svg]:size-4',
                small: 'h-6 gap-[5px] rounded p-[5px] text-small-strong [&_svg]:size-[14px]',
            },
            iconOnly: {
                true: 'gap-0 px-0 py-0',
            },
        },
        compoundVariants: [
            {
                variant: 'hypnoAi',
                class: 'rounded-full',
            },
            {
                variant: 'hypnoAi',
                size: 'large',
                class: 'px-6',
            },
            {
                variant: 'hypnoAi',
                size: 'medium',
                class: 'px-4',
            },
            {
                variant: 'hypnoAi',
                size: 'small',
                class: 'px-2.5',
            },
            {
                variant: ['onboarding', 'onboardingOutlined'],
                size: 'large',
                class: 'h-[74px] gap-2.5 rounded-full px-10 py-[5px] text-button-lg [&_svg]:size-10',
            },
            {
                variant: ['onboarding', 'onboardingOutlined'],
                size: 'medium',
                class: 'h-[60px] gap-2 rounded-full px-8 py-1 text-button-lg [&_svg]:size-[35px]',
            },
            {
                variant: ['onboarding', 'onboardingOutlined'],
                size: 'small',
                class: 'h-[45px] gap-[5px] rounded-full px-5 py-[3px] text-button [&_svg]:size-6',
            },
            {
                // One height, whatever the size.
                variant: ['accent', 'quiet'],
                class: 'h-10 gap-2 rounded-md px-4 py-0 text-button [&_svg]:size-4',
            },
            {
                variant: 'hypnoAiIcons',
                size: 'large',
                class: 'aspect-square h-[45px] w-[45px] min-h-[45px] min-w-[45px] max-h-[45px] max-w-[45px] gap-0 rounded-lg px-0 py-0',
            },
            {
                variant: 'hypnoAiIcons',
                size: 'medium',
                class: 'aspect-square h-[35px] w-[35px] min-h-[35px] min-w-[35px] max-h-[35px] max-w-[35px] gap-0 rounded-lg px-0 py-0',
            },
            {
                variant: 'hypnoAiIcons',
                size: 'small',
                class: 'aspect-square h-6 w-6 min-h-6 min-w-6 max-h-6 max-w-6 gap-0 rounded-md px-0 py-0',
            },
            {
                iconOnly: true,
                size: 'large',
                class: 'aspect-square h-[45px] w-[45px] min-h-[45px] min-w-[45px] max-h-[45px] max-w-[45px] gap-0 rounded-lg px-0 py-0',
            },
            {
                iconOnly: true,
                size: 'medium',
                class: 'aspect-square h-[35px] w-[35px] min-h-[35px] min-w-[35px] max-h-[35px] max-w-[35px] gap-0 rounded-lg px-0 py-0',
            },
            {
                iconOnly: true,
                size: 'small',
                class: 'aspect-square h-6 w-6 min-h-6 min-w-6 max-h-6 max-w-6 gap-0 rounded-md px-0 py-0',
            },
        ],
        defaultVariants: {
            variant: 'primary',
            size: 'large',
        },
    },
)

export type PzazButtonVariant = NonNullable<
    VariantProps<typeof buttonVariants>['variant']
>
export type PzazButtonSize = NonNullable<
    VariantProps<typeof buttonVariants>['size']
>

export type PzazButtonProps = {
    /** Optional leading icon; use any icon component. Size is typically 24 / 16 / 14 px for large / medium / small. */
    leftIcon?: ReactNode
    className?: string
    children?: ReactNode
    /** When true, styles merge onto the single child element (same pattern as Shadcn `Button`). */
    asChild?: boolean
    /** When true, renders a square icon-only button (no horizontal padding, centered). Size follows the `size` prop (45/35/24px). */
    iconOnly?: boolean
    /** For a button that spends credits: shows what it costs, with the spiral beside the number instead of leading the label, and disables it when the balance doesn't cover that. From `useCreditCost`. */
    credit?: CreditState | null
    /** The box around the button while `credit` blocks it; pass `w-full` for a full-width button. */
    blockedClassName?: string
} & VariantProps<typeof buttonVariants> &
    ButtonHTMLAttributes<HTMLButtonElement>

export const PzazButton = forwardRef<HTMLButtonElement, PzazButtonProps>(
    function PzazButton(
        {
            className,
            variant = 'primary',
            size = 'large',
            leftIcon,
            children,
            disabled,
            type = 'button',
            style,
            asChild = false,
            iconOnly = false,
            credit,
            blockedClassName,
            ...props
        },
        ref,
    ) {
        const resolvedSize = size ?? 'large'
        const cost = credit?.cost ?? null
        const iconNode =
            cost && !cost.free && leftIcon === undefined ? null : variant ===
                  'hypnoAi' && leftIcon === undefined ? (
                <HypnoAiTextButtonIcon size={resolvedSize} />
            ) : variant === 'hypnoAiIcons' && leftIcon === undefined ? (
                <HypnoAiIconsButtonIcon size={resolvedSize} />
            ) : (
                leftIcon
            )

        const showHypnoImageOverlay =
            variant === 'hypnoAi' || variant === 'hypnoAiIcons'

        if (asChild) {
            // Slot merges its props onto its single child. Wrapping that
            // child in a Fragment (icon + children, as below) would put the
            // classes on the Fragment and leave the link unstyled; Slottable
            // marks the child to style and puts the icon inside it instead.
            return (
                <Slot.Root
                    ref={ref}
                    data-slot="button"
                    data-variant={variant}
                    data-size={resolvedSize}
                    // Slot's own props have no `disabled`; it still reaches the child.
                    {...{ disabled }}
                    className={cn(
                        buttonVariants({ variant, size, iconOnly }),
                        className,
                    )}
                    style={style}
                    {...props}
                >
                    {iconNode ? (
                        <span className="relative z-[1] inline-flex shrink-0 items-center justify-center text-inherit">
                            {iconNode}
                        </span>
                    ) : null}
                    <Slot.Slottable>{children}</Slot.Slottable>
                </Slot.Root>
            )
        }

        const hypnoForegroundGap =
            variant === 'hypnoAiIcons'
                ? 'gap-0'
                : resolvedSize === 'large'
                  ? 'gap-2.5'
                  : resolvedSize === 'medium'
                    ? 'gap-[7px]'
                    : 'gap-[5px]'

        // A square icon button has no room for the number: it grows to fit.
        const fitsCost =
            cost && (iconOnly || variant === 'hypnoAiIcons')
                ? 'aspect-auto w-auto max-w-none px-2'
                : undefined
        const button = (
            <button
                ref={ref}
                data-slot="button"
                data-variant={variant}
                data-size={resolvedSize}
                type={type}
                disabled={disabled || credit?.blocked}
                className={cn(
                    buttonVariants({ variant, size, iconOnly }),
                    fitsCost,
                    className,
                )}
                style={style}
                {...props}
            >
                {showHypnoImageOverlay ? (
                    <span
                        className={cn(
                            'relative z-[1] inline-flex min-w-0 items-center text-inherit',
                            hypnoForegroundGap,
                        )}
                    >
                        {iconNode ? (
                            <span className="inline-flex shrink-0 items-center justify-center">
                                {iconNode}
                            </span>
                        ) : null}
                        {children}
                    </span>
                ) : (
                    <>
                        {iconNode ? (
                            <span className="relative z-[1] inline-flex shrink-0 items-center justify-center text-inherit">
                                {iconNode}
                            </span>
                        ) : null}
                        {children}
                    </>
                )}
                {cost ? <PzazCreditCost cost={cost} /> : null}
            </button>
        )
        return credit?.blocked && credit.blockedHint ? (
            <PzazCreditBlocked
                hint={credit.blockedHint}
                className={blockedClassName}
            >
                {button}
            </PzazCreditBlocked>
        ) : (
            button
        )
    },
)

export { buttonVariants }
