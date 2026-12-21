import { cn } from '@/shared/lib/utils'
import { cva } from 'class-variance-authority'
import type { PzazTextareaContract } from './pzaz-textarea.contract'
import type { ComponentProps } from 'react'

export const pzazTextareaVariants = cva(
    'flex flex-col items-start gap-[10px] border-[0.5px] border-purple-soft bg-white font-sans font-normal not-italic leading-normal text-text outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-purple focus-visible:ring-1 focus-visible:ring-purple disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive',
    {
        variants: {
            size: {
                small: 'w-[182px] h-[60px] p-[5px] rounded-sm text-small',
                medium: 'w-[250px] h-[100px] px-[8px] py-[9px] rounded-sm text-body',
                large: 'w-[345px] h-[120px] px-[10px] py-[9px] rounded-md text-body-lg',
            } satisfies Record<PzazTextareaContract['size'], string>,
        },
        defaultVariants: {
            size: 'small',
        },
    },
)

export interface PzazTextareaProps
    extends ComponentProps<'textarea'>, Partial<PzazTextareaContract> {}

function PzazTextarea({
    size = 'small',
    className,
    ...props
}: PzazTextareaProps) {
    return (
        <textarea
            data-slot="textarea"
            className={cn(pzazTextareaVariants({ size }), className)}
            {...props}
        />
    )
}

export { PzazTextarea }
