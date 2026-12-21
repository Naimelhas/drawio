import { Colorful, type ColorResult } from '@uiw/react-color'

/** The colour picker's wheel. Its own module, so @uiw/react-color only
 *  downloads when the picker opens (`PzazColorSelector`). */
export function PzazColorWheel({
    color,
    onChange,
}: {
    color: string
    onChange: (hex: string) => void
}) {
    return (
        <Colorful
            color={color}
            disableAlpha={true}
            style={{ boxShadow: 'none' }}
            onChange={(c: ColorResult) => onChange(c.hex)}
        />
    )
}
