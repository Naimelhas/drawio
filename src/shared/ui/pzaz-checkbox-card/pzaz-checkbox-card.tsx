import { useId, type ReactNode } from 'react'

import { cn } from '@/shared/lib/utils'

import { PzazCheckbox } from '../pzaz-checkbox/pzaz-checkbox'

export type PzazCheckboxCardProps = {
    label: string
    description?: string
    /** Shown at the card's top left, in purple. */
    icon?: ReactNode
    checked: boolean
    onCheckedChange: (checked: boolean) => void
    disabled?: boolean
    /** Said on hover: why it's off, for instance. */
    title?: string
    className?: string
}

/**
 * A selection card that can be one of several picked: a card with an icon,
 * a name and an optional description, and a checkbox at its top right.
 * Clicking anywhere on it ticks it; ticked, it's lilac with a purple edge,
 * as `PzazSelectionCard` picked. The checkbox is named by the card's name
 * and described by its description.
 */
export function PzazCheckboxCard({
    label,
    description,
    icon,
    checked,
    onCheckedChange,
    disabled = false,
    title,
    className,
}: PzazCheckboxCardProps) {
    const id = useId()
    return (
        <label
            htmlFor={id}
            title={title}
            data-slot="checkbox-card"
            data-state={checked ? 'checked' : 'unchecked'}
            className={cn(
                'flex min-w-0 cursor-pointer flex-col gap-2 rounded-xl border-2 p-3 transition-colors duration-200 has-focus-visible:ring-2 has-focus-visible:ring-purple has-focus-visible:ring-offset-2',
                disabled
                    ? 'cursor-not-allowed border-line bg-paper text-text-muted'
                    : checked
                      ? 'border-purple bg-lilac text-text'
                      : 'border-lilac bg-white text-text hover:border-purple',
                className,
            )}
        >
            <span className="flex items-start justify-between gap-2">
                {icon && (
                    <span
                        aria-hidden
                        className={cn(
                            '[&>svg]:size-5',
                            disabled ? 'text-text-muted' : 'text-purple',
                        )}
                    >
                        {icon}
                    </span>
                )}
                <PzazCheckbox
                    id={id}
                    size="small"
                    className="ml-auto"
                    aria-labelledby={`${id}-label`}
                    aria-describedby={
                        description ? `${id}-description` : undefined
                    }
                    checked={checked}
                    disabled={disabled}
                    onCheckedChange={(on) => onCheckedChange(on === true)}
                />
            </span>
            <span id={`${id}-label`} className="text-small-strong">
                {label}
            </span>
            {description && (
                <span
                    id={`${id}-description`}
                    className="line-clamp-2 text-small text-text-muted"
                >
                    {description}
                </span>
            )}
        </label>
    )
}
