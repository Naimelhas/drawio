import type { KeyboardEvent, ReactElement, ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { cn } from '@/shared/lib/utils'

import { HypnoLogoIcon } from '../pzaz-button/hypno-eye-ai-icon'
import { Popover, PopoverContent, PopoverTrigger } from '../shadcn/popover'

/** What an AI action costs. `max` makes it a range; `free` shows "Free";
 *  `about` says it's an estimate (the action charges what it uses). */
export type CreditCost = {
    min: number
    max?: number
    free?: boolean
    about?: boolean
}

/** What a button that spends credits needs (see `useCreditCost`). */
export type CreditState = {
    /** The number on the button; null shows none. */
    cost: CreditCost | null
    /** The balance doesn't cover the cost: the button can't be pressed. */
    blocked: boolean
    /** Says why, shown when the blocked button is tapped. */
    blockedHint?: ReactNode
    /** The numbers, for an action that isn't a button (a toolbar action). */
    shortfall?: { requiredCredits: number; availableCredits: number }
}

/** The spiral and the credits an action costs, the same on every button. */
export function PzazCreditCost({
    cost,
    className,
}: {
    cost: CreditCost
    className?: string
}) {
    const { t, i18n } = useTranslation()
    const format = (credits: number) => credits.toLocaleString(i18n.language)

    if (cost.free) {
        return (
            <span className={cn('relative z-[1] shrink-0', className)}>
                {t('credits.free', 'Free')}
            </span>
        )
    }
    const isRange = cost.max != null && cost.max !== cost.min
    return (
        <span
            className={cn(
                'relative z-[1] inline-flex shrink-0 items-center gap-1.5 tabular-nums',
                className,
            )}
        >
            {/* Sized by the text: a button sizes its icons bigger than this. */}
            <HypnoLogoIcon className="size-[1.15em] [&_svg]:size-full!" />
            {cost.about && (
                <span aria-hidden className="text-small">
                    {t('credits.about', 'about')}
                </span>
            )}
            <span aria-hidden>
                {isRange
                    ? `${format(cost.min)}–${format(cost.max ?? cost.min)}`
                    : format(cost.min)}
            </span>
            <span className="sr-only">
                {isRange
                    ? t('credits.costRange', '{{min}} to {{max}} credits', {
                          min: format(cost.min),
                          max: format(cost.max ?? cost.min),
                      })
                    : // 1 credit, not 1 credits (on request).
                      cost.about
                      ? t('credits.aboutCount', 'about {{credits}} credits', {
                            count: cost.min,
                            credits: format(cost.min),
                            defaultValue_one: 'about {{credits}} credit',
                        })
                      : t('credits.costCount', '{{credits}} credits', {
                            count: cost.min,
                            credits: format(cost.min),
                            defaultValue_one: '{{credits}} credit',
                        })}
            </span>
        </span>
    )
}

const pressOnKey = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        event.currentTarget.click()
    }
}

/**
 * Around a disabled button that costs more than the balance: the button itself
 * can't be pressed (a disabled button lets taps through to this box), and
 * tapping the box says why, on touch screens too, which have no hover.
 */
export function PzazCreditBlocked({
    hint,
    className,
    children,
}: {
    hint: ReactNode
    className?: string
    children: ReactElement
}) {
    const { t } = useTranslation()
    return (
        <Popover>
            <PopoverTrigger asChild>
                <span
                    role="button"
                    tabIndex={0}
                    aria-label={t(
                        'credits.blockedLabel',
                        'Not enough credits. Show why.',
                    )}
                    onKeyDown={pressOnKey}
                    className={cn(
                        // Link buttons turn pointer events back on when
                        // disabled, which would swallow the tap.
                        'inline-flex cursor-not-allowed rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&_button]:pointer-events-none',
                        className,
                    )}
                >
                    {children}
                </span>
            </PopoverTrigger>
            <PopoverContent className="w-64 p-3">{hint}</PopoverContent>
        </Popover>
    )
}
