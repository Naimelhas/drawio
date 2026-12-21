import type { CSSProperties } from 'react'
import { hypnoIconsIconSizePx } from './hypno-assets'

export type HypnoBuiltinIconSize = 'large' | 'medium' | 'small'

type HypnoAiTextIconProps = {
    size: HypnoBuiltinIconSize
    className?: string
}

/**
 * Inline spiral SVG so `fill="currentColor"` inherits the button's text color
 * (e.g. `text-white`). An `<img src=…>` loads the SVG as an
 * isolated document and cannot inherit the parent's CSS `color`.
 */
function HypnoEyeSpiralSvg({ className }: { className?: string }) {
    return (
        <svg
            aria-hidden="true"
            className={className}
            fill="none"
            viewBox="0 0 21 20.2269"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                fill="currentColor"
                d="M5.32074 20.2269C5.01404 20.0873 4.75991 19.8953 4.50579 19.7121C2.95476 18.5777 1.75425 17.1466 0.99188 15.3927C-0.357602 12.3124 -0.340078 9.23205 1.1058 6.18664C2.23621 3.80442 4.04136 2.05047 6.45991 0.98589C9.54444 -0.375382 12.629 -0.314299 15.7047 1.0906C17.0367 1.6927 18.0006 2.6962 18.8769 3.81315C19.6042 4.74684 20.1388 5.79397 20.4893 6.92836C21.2429 9.40657 21.1991 11.8499 20.1125 14.2234C19.0872 16.4747 17.4047 18.089 15.0826 18.9791C12.8393 19.843 10.5872 19.7819 8.40527 18.7609C6.70527 17.9669 5.42589 16.719 4.646 15C3.78723 13.1152 3.72589 11.1954 4.56713 9.29313C5.24187 7.75734 6.37228 6.63167 7.95836 6.02957C9.36042 5.48856 10.78 5.50601 12.1382 6.16047C13.4702 6.8062 14.3377 7.8446 14.6357 9.31931C14.9248 10.7766 14.2151 12.3211 12.9444 12.9494C12.1733 13.3333 11.3934 13.3595 10.631 12.9494C9.77228 12.4956 9.42176 11.4834 9.80733 10.7155C10.0965 10.1396 10.7975 9.91269 11.2883 10.2617C11.5336 10.4363 11.6212 10.7591 11.481 10.986C11.4285 11.0733 11.3496 11.1518 11.2444 11.1518C11.1218 11.1605 11.0341 11.1169 11.0429 10.9685C11.0429 10.8987 11.0955 10.8027 10.9903 10.7766C10.8939 10.7504 10.8151 10.794 10.7537 10.8726C10.631 11.0209 10.6573 11.3089 10.8151 11.4834C11.0166 11.7103 11.4022 11.7801 11.7001 11.6492C12.2259 11.4223 12.5151 10.8377 12.4274 10.2705C12.2609 9.24078 11.3233 8.62995 10.3506 8.67358C9.21145 8.71721 8.38774 9.30186 7.87949 10.3054C7.12589 11.7801 7.53774 13.5689 8.72949 14.7382C9.85114 15.8464 11.2357 16.2827 12.7955 16.1082C14.6006 15.8988 16.0027 14.9913 17.0104 13.4991C17.9656 12.0855 18.281 10.5235 18.0357 8.8481C17.729 6.74511 16.6687 5.09588 14.9424 3.8655C13.2336 2.64385 11.3145 2.18136 9.23774 2.4257C6.7228 2.72238 4.70734 3.91786 3.1826 5.90741C1.66662 7.87951 1.11456 10.1483 1.30734 12.6003C1.43878 14.267 1.92074 15.829 2.79703 17.2601C3.41043 18.2723 4.20785 19.1274 5.08414 19.9128C5.17177 19.9913 5.25063 20.0699 5.3295 20.1484C5.33826 20.1571 5.3295 20.1833 5.33826 20.2269H5.32074Z"
            />
        </svg>
    )
}

/**
 * The Hypno spiral as a standalone glyph with a Phosphor-like API (`size`,
 * `className`, `style`), so it can sit in icon catalogs next to Phosphor
 * icons (e.g. the project icon picker).
 */
export function HypnoLogoIcon({
    size,
    className,
    style,
}: {
    size?: number | string
    className?: string
    style?: CSSProperties
}) {
    // Without an explicit size, a sizing class (e.g. `size-5`) wins; with
    // neither, it follows the font size like Phosphor's 1em default.
    const box = size ?? (className?.includes('size-') ? undefined : '1em')
    return (
        <span
            className={`inline-flex shrink-0 ${className ?? ''}`}
            style={
                box === undefined
                    ? style
                    : { width: box, height: box, ...style }
            }
        >
            <HypnoEyeSpiralSvg className="size-full" />
        </span>
    )
}

/** Built-in spiral for `hypnoAi` (single SVG scaled per size). */
export function HypnoAiTextButtonIcon({
    size,
    className,
}: HypnoAiTextIconProps) {
    const box =
        size === 'large'
            ? 'size-6'
            : size === 'medium'
              ? 'size-4'
              : 'size-[14px]'

    return (
        <span className={`inline-flex shrink-0 ${box} ${className ?? ''}`}>
            <HypnoEyeSpiralSvg className="size-full" />
        </span>
    )
}

/** Built-in spiral for `hypnoAiIcons` — same asset as {@link HypnoAiTextButtonIcon}. */
export function HypnoAiIconsButtonIcon({
    size,
    className,
}: HypnoAiTextIconProps) {
    const iconSizePx = hypnoIconsIconSizePx[size]
    return (
        <span
            className={`inline-flex shrink-0 items-center justify-center ${className ?? ''}`}
            style={{ width: iconSizePx, height: iconSizePx }}
        >
            <HypnoEyeSpiralSvg className="size-full" />
        </span>
    )
}
