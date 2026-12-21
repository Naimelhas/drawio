import { z } from 'zod'

export const pzazTextareaSchema = z.object({
    size: z.enum(['small', 'medium', 'large']).describe('element size'),
    disabled: z.boolean().optional(),
})

export type PzazTextareaContract = z.infer<typeof pzazTextareaSchema>
