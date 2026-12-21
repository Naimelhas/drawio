/* The first built-in elements: simple line drawings, each an SVG path in its
 * own box (`w` by `h`), drawn in the stroke's colour. The element pack
 * (`elementPack.ts`) took their place in the library; they stay here so the
 * drawings that have them still show them. A drawing keeps only an
 * element's id, so ids never change: a saved drawing refers to them. */

/** A legacy group, or a pack group's id. */
export type ElementGroup = string

export type LegacyGroup =
    | 'furniture'
    | 'vehicles'
    | 'nature'
    | 'buildings'
    | 'props'
    | 'food'
    | 'tech'

export interface ElementDef {
    id: string
    group: ElementGroup
    w: number
    h: number
    /** SVG path data, in the box. */
    d: string
    /** Path data filled in the stroke's colour (a pack drawing's dots). */
    fill?: string
    /** A pack drawing's English name, from the pack's index. */
    name?: string
    /** A storyboard mark (an arrow, a speech balloon, framing): kept on the
     *  drawing but not painted into a render. */
    mark?: boolean
}

const rect = (x: number, y: number, w: number, h: number) =>
    `M${x} ${y} H${x + w} V${y + h} H${x} Z`
const circle = (cx: number, cy: number, r: number) =>
    `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy}`
/** `n` lines across from `x0` to `x1`, from `y` down by `step`. */
const across = (x0: number, x1: number, y: number, step: number, n: number) =>
    Array.from({ length: n }, (_, i) => `M${x0} ${y + i * step} H${x1}`).join(
        ' ',
    )
/** A grid of `cols` by `rows` small windows. */
const windows = (
    x: number,
    y: number,
    cols: number,
    rows: number,
    w: number,
    h: number,
    gap: number,
) =>
    Array.from({ length: cols * rows }, (_, i) =>
        rect(
            x + (i % cols) * (w + gap),
            y + Math.floor(i / cols) * (h + gap),
            w,
            h,
        ),
    ).join(' ')

const furniture: Omit<ElementDef, 'group'>[] = [
    {
        id: 'chair',
        w: 60,
        h: 100,
        d: `${rect(14, 4, 32, 46)} ${rect(8, 50, 44, 8)} M12 58 V96 M48 58 V96`,
    },
    {
        id: 'armchair',
        w: 100,
        h: 80,
        d: `M15 40 V10 Q15 2 25 2 H75 Q85 2 85 10 V40 ${rect(5, 35, 15, 30)} ${rect(80, 35, 15, 30)} ${rect(20, 45, 60, 20)} M10 65 V78 M90 65 V78`,
    },
    {
        id: 'sofa',
        w: 140,
        h: 70,
        d: `M10 30 V10 Q10 2 18 2 H122 Q130 2 130 10 V30 ${rect(2, 28, 14, 30)} ${rect(124, 28, 14, 30)} ${rect(16, 38, 108, 20)} M70 38 V58 M8 58 V68 M132 58 V68`,
    },
    {
        id: 'table',
        w: 120,
        h: 70,
        d: `${rect(2, 10, 116, 8)} M12 18 V68 M108 18 V68`,
    },
    {
        id: 'desk',
        w: 120,
        h: 75,
        d: `${rect(2, 4, 116, 8)} M6 12 V73 M114 12 V73 ${rect(70, 12, 40, 48)} M70 36 H110 M86 24 H94 M86 48 H94`,
    },
    {
        id: 'bed',
        w: 140,
        h: 70,
        d: `M4 10 V68 M4 40 H136 V68 M4 52 H136 M10 40 V26 Q10 20 16 20 H36 Q42 20 42 26 V40 M42 34 H136 V40`,
    },
    {
        id: 'lamp',
        w: 50,
        h: 120,
        d: `M10 30 L18 4 H32 L40 30 Z M25 30 V114 M10 116 H40`,
    },
    {
        id: 'bookshelf',
        w: 80,
        h: 110,
        d: `${rect(4, 2, 72, 106)} M4 36 H76 M4 72 H76 M12 10 V36 M20 14 V36 M28 10 V36 M36 16 V36 M44 44 V72 M52 40 V72 M60 46 V72 M14 80 V108 M22 84 V108 M48 82 L60 108`,
    },
    {
        id: 'stool',
        w: 40,
        h: 70,
        d: `${rect(4, 4, 32, 8)} M8 12 L4 68 M32 12 L36 68 M7 44 H33`,
    },
    {
        id: 'wardrobe',
        w: 80,
        h: 120,
        d: `${rect(4, 2, 72, 110)} M40 2 V112 M34 50 V64 M46 50 V64 M8 112 V118 M72 112 V118`,
    },
    {
        id: 'bathtub',
        w: 140,
        h: 60,
        d: `M2 14 H138 M8 14 Q8 52 30 52 H110 Q132 52 132 14 M30 52 L26 58 M110 52 L114 58 M20 14 V4 H30`,
    },
    {
        id: 'bench',
        w: 120,
        h: 60,
        d: `${rect(4, 4, 112, 8)} ${rect(4, 24, 112, 6)} M14 30 V58 M106 30 V58 M14 12 V24 M106 12 V24`,
    },
]

const vehicles: Omit<ElementDef, 'group'>[] = [
    {
        id: 'car',
        w: 140,
        h: 56,
        d: `M22 44 H4 V32 Q4 26 12 25 L34 22 L50 6 H96 L114 22 L130 24 Q136 26 136 34 V44 H118 M98 44 H42 M54 10 L40 22 H72 V10 Z M78 10 V22 H106 L94 10 Z ${circle(32, 44, 10)} ${circle(108, 44, 10)}`,
    },
    {
        id: 'bus',
        w: 150,
        h: 70,
        d: `M20 58 H6 Q2 58 2 54 V8 Q2 4 6 4 H144 Q148 4 148 8 V54 Q148 58 144 58 H130 M110 58 H40 ${windows(10, 12, 4, 1, 22, 18, 6)} ${rect(120, 12, 20, 40)} ${circle(30, 58, 10)} ${circle(120, 58, 10)}`,
    },
    {
        id: 'truck',
        w: 150,
        h: 68,
        d: `${rect(2, 4, 96, 48)} M98 52 V18 H124 L146 34 V52 H136 M116 52 H98 M104 22 H122 L136 34 H104 Z ${circle(24, 56, 9)} ${circle(76, 56, 9)} ${circle(126, 56, 9)}`,
    },
    {
        id: 'van',
        w: 140,
        h: 66,
        d: `M24 54 H4 V14 Q4 6 12 6 H100 L128 30 Q136 32 136 40 V54 H116 M96 54 H44 M104 12 L124 30 H104 Z ${rect(12, 14, 28, 16)} ${circle(34, 54, 10)} ${circle(106, 54, 10)}`,
    },
    {
        id: 'bicycle',
        w: 110,
        h: 70,
        d: `${circle(24, 46, 20)} ${circle(86, 46, 20)} M24 46 L44 20 H78 L86 46 M44 20 L56 46 L78 20 M24 46 H56 M38 12 H50 M44 20 L42 12 M78 20 L76 10 H86`,
    },
    {
        id: 'motorbike',
        w: 120,
        h: 68,
        d: `${circle(22, 50, 16)} ${circle(98, 50, 16)} M22 50 L46 30 H74 L98 50 M46 30 L56 50 H76 L74 30 M74 30 L84 14 H94 M40 26 H62`,
    },
    {
        id: 'scooter',
        w: 80,
        h: 80,
        d: `${circle(12, 68, 9)} ${circle(68, 68, 9)} M21 68 H59 M62 62 L66 4 M58 4 H74`,
    },
    {
        id: 'boat',
        w: 140,
        h: 80,
        d: `M2 50 H138 L120 76 H20 Z M70 50 V4 M72 6 L118 46 H72 Z M68 12 L30 46 H68 Z`,
    },
    {
        id: 'plane',
        w: 150,
        h: 60,
        d: `M4 30 Q4 22 14 22 H120 Q146 24 146 30 Q146 36 120 38 H14 Q4 38 4 30 Z M60 22 L84 2 H94 L82 22 M60 38 L84 58 H94 L82 38 M14 22 L6 6 H16 L30 22`,
    },
    {
        id: 'helicopter',
        w: 140,
        h: 70,
        d: `M30 40 Q30 20 46 20 H84 Q104 20 104 40 Q104 58 84 58 H50 Q30 58 30 40 Z M30 36 H4 M4 28 V44 M20 10 H120 M67 10 V20 M44 58 V68 M88 58 V68 M34 68 H100 M84 26 Q96 28 98 40 H84 Z`,
    },
    {
        id: 'train',
        w: 150,
        h: 80,
        d: `${rect(40, 20, 106, 44)} ${rect(4, 4, 36, 60)} ${rect(12, 12, 20, 16)} M110 20 V6 H124 V20 M146 64 L150 72 ${circle(24, 68, 10)} ${circle(70, 68, 10)} ${circle(112, 68, 10)}`,
    },
]

const nature: Omit<ElementDef, 'group'>[] = [
    {
        id: 'tree',
        w: 80,
        h: 120,
        d: `M40 4 Q62 4 64 24 Q80 30 74 50 Q76 72 52 72 H28 Q4 72 6 50 Q0 30 16 24 Q18 4 40 4 Z M34 72 V116 H46 V72 M40 92 L54 80`,
    },
    {
        id: 'pine',
        w: 70,
        h: 120,
        d: `M35 2 L56 36 H44 L62 66 H48 L68 96 H2 L22 66 H8 L26 36 H14 Z M30 96 V118 H40 V96`,
    },
    {
        id: 'palm',
        w: 90,
        h: 120,
        d: `M46 40 Q40 80 48 118 M54 40 Q48 80 56 118 M50 40 Q30 20 4 34 M50 40 Q70 18 88 32 M50 40 Q46 14 30 4 M50 40 Q62 12 76 8 M50 40 Q30 44 14 62 M50 40 Q72 46 82 62`,
    },
    {
        id: 'bush',
        w: 100,
        h: 60,
        d: `M6 58 Q0 40 16 34 Q18 14 40 18 Q52 4 66 18 Q88 14 86 34 Q100 40 94 58 Z`,
    },
    {
        id: 'flower',
        w: 40,
        h: 90,
        d: `${circle(20, 20, 5)} ${circle(20, 8, 7)} ${circle(32, 20, 7)} ${circle(20, 32, 7)} ${circle(8, 20, 7)} M20 39 V88 M20 66 Q30 54 38 58 Q30 70 20 66`,
    },
    {
        id: 'grass',
        w: 80,
        h: 40,
        d: `M4 38 Q8 20 2 6 M14 38 Q14 18 22 4 M26 38 Q30 22 28 10 M40 38 Q38 16 46 2 M52 38 Q56 22 50 8 M64 38 Q64 20 72 6 M76 38 Q78 26 74 14`,
    },
    {
        id: 'rock',
        w: 90,
        h: 60,
        d: `M4 56 L12 30 L34 10 L58 8 L80 26 L88 56 Z M34 10 L42 30 L80 26 M42 30 L30 56`,
    },
    {
        id: 'mountain',
        w: 150,
        h: 90,
        d: `M2 88 L54 14 L76 44 L96 22 L148 88 Z M42 30 L54 38 L64 28`,
    },
    {
        id: 'sun',
        w: 80,
        h: 80,
        d: `${circle(40, 40, 16)} M40 4 V16 M40 64 V76 M4 40 H16 M64 40 H76 M14 14 L22 22 M58 58 L66 66 M66 14 L58 22 M14 66 L22 58`,
    },
    {
        id: 'moon',
        w: 50,
        h: 70,
        d: `M40 4 Q8 10 8 36 Q8 64 42 66 Q20 56 20 36 Q20 16 40 4 Z`,
    },
    {
        id: 'cloud',
        w: 120,
        h: 60,
        d: `M20 56 Q2 56 4 40 Q6 26 22 28 Q26 6 50 8 Q66 0 78 14 Q98 8 104 28 Q118 32 116 44 Q114 56 98 56 Z`,
    },
    {
        id: 'waves',
        w: 120,
        h: 40,
        d: `M2 14 Q17 2 32 14 Q47 26 62 14 Q77 2 92 14 Q107 26 118 14 M2 28 Q17 18 32 28 Q47 38 62 28 Q77 18 92 28 Q107 38 118 28`,
    },
]

const buildings: Omit<ElementDef, 'group'>[] = [
    {
        id: 'house',
        w: 100,
        h: 100,
        d: `M6 44 L50 6 L94 44 M14 38 V96 H86 V38 M70 26 V12 H80 V34 ${rect(42, 62, 16, 34)} ${rect(22, 52, 14, 14)} ${rect(64, 52, 14, 14)}`,
    },
    {
        id: 'flats',
        w: 70,
        h: 130,
        d: `${rect(4, 4, 62, 124)} ${windows(12, 12, 3, 6, 10, 10, 8)} ${rect(28, 112, 14, 16)}`,
    },
    {
        id: 'skyscraper',
        w: 60,
        h: 150,
        d: `${rect(6, 16, 48, 132)} M18 16 L30 6 L42 16 M30 6 V0 M18 26 V140 M30 26 V140 M42 26 V140`,
    },
    {
        id: 'shop',
        w: 120,
        h: 90,
        d: `${rect(4, 30, 112, 58)} ${rect(30, 2, 60, 14)} M2 30 L10 18 H110 L118 30 Z ${rect(16, 50, 22, 38)} ${rect(50, 46, 58, 28)}`,
    },
    {
        id: 'castle',
        w: 130,
        h: 110,
        d: `M4 108 V20 H12 V28 H20 V20 H28 V28 H36 V20 H44 V50 H86 V20 H94 V28 H102 V20 H110 V28 H118 V20 H126 V108 Z M44 50 V40 H52 V50 M78 50 V40 H86 M52 108 V82 Q65 68 78 82 V108`,
    },
    {
        id: 'church',
        w: 90,
        h: 130,
        d: `M45 2 V20 M38 10 H52 M30 50 L45 22 L60 50 M30 50 V128 M60 50 V128 M4 128 V74 L30 60 M60 60 L86 74 V128 M4 128 H86 M38 128 V104 Q45 96 52 104 V128`,
    },
    {
        id: 'barn',
        w: 110,
        h: 90,
        d: `M4 88 V38 L20 14 H90 L106 38 V88 Z M4 38 H106 ${rect(38, 54, 34, 34)} M38 54 L72 88 M72 54 L38 88`,
    },
    {
        id: 'tent',
        w: 110,
        h: 70,
        d: `M4 68 L55 4 L106 68 Z M42 68 L55 34 L68 68`,
    },
    {
        id: 'lighthouse',
        w: 60,
        h: 130,
        d: `M14 128 L20 40 H40 L46 128 Z M20 40 V28 H40 V40 M16 28 H44 M24 28 V16 Q30 8 36 16 V28 M18 70 H42 M16 100 H44`,
    },
    {
        id: 'bridge',
        w: 150,
        h: 60,
        d: `M2 20 H148 M2 28 H148 M2 28 V58 M148 28 V58 M20 58 Q75 4 130 58 M48 28 V40 M75 28 V31 M102 28 V40`,
    },
    {
        id: 'door',
        w: 60,
        h: 110,
        d: `${rect(6, 4, 48, 104)} ${rect(14, 14, 28, 36)} ${rect(14, 60, 28, 38)} ${circle(48, 56, 2.5)}`,
    },
    {
        id: 'window',
        w: 80,
        h: 80,
        d: `${rect(4, 4, 72, 70)} M40 4 V74 M4 39 H76 M0 78 H80`,
    },
    {
        id: 'fence',
        w: 140,
        h: 60,
        d: `${Array.from({ length: 7 }, (_, i) => `M${8 + i * 20} 58 V12 L${14 + i * 20} 4 L${20 + i * 20} 12 V58`).join(' ')} ${across(2, 138, 22, 22, 2)}`,
    },
]

const props: Omit<ElementDef, 'group'>[] = [
    {
        id: 'box',
        w: 80,
        h: 72,
        d: `M4 20 L40 4 L76 20 V56 L40 70 L4 56 Z M4 20 L40 34 L76 20 M40 34 V70`,
    },
    {
        id: 'suitcase',
        w: 90,
        h: 70,
        d: `${rect(4, 16, 82, 52)} M32 16 V6 H58 V16 M4 34 H86`,
    },
    {
        id: 'backpack',
        w: 70,
        h: 90,
        d: `M10 30 Q10 14 35 14 Q60 14 60 30 V86 H10 Z M24 14 Q24 2 35 2 Q46 2 46 14 ${rect(18, 52, 34, 22)}`,
    },
    {
        id: 'umbrella',
        w: 90,
        h: 100,
        d: `M4 40 Q4 4 45 4 Q86 4 86 40 Q76 32 66 40 Q56 32 45 40 Q34 32 24 40 Q14 32 4 40 Z M45 40 V88 Q45 96 37 96 Q30 96 30 88`,
    },
    {
        id: 'book',
        w: 80,
        h: 60,
        d: `M40 10 Q20 0 4 6 V54 Q20 48 40 58 Q60 48 76 54 V6 Q60 0 40 10 Z M40 10 V58`,
    },
    {
        id: 'clock',
        w: 70,
        h: 70,
        d: `${circle(35, 35, 31)} M35 14 V35 L50 44`,
    },
    {
        id: 'key',
        w: 90,
        h: 40,
        d: `${circle(16, 20, 12)} M28 20 H86 M72 20 V32 M82 20 V30`,
    },
    {
        id: 'ball',
        w: 60,
        h: 60,
        d: `${circle(30, 30, 26)} M4 30 Q30 18 56 30 M30 4 Q18 30 30 56`,
    },
    {
        id: 'guitar',
        w: 50,
        h: 130,
        d: `M25 60 Q42 60 42 76 Q42 86 36 90 Q46 96 46 110 Q46 128 25 128 Q4 128 4 110 Q4 96 14 90 Q8 86 8 76 Q8 60 25 60 Z M21 62 V10 H29 V62 ${rect(19, 2, 12, 8)} ${circle(25, 102, 6)}`,
    },
    {
        id: 'candle',
        w: 30,
        h: 80,
        d: `${rect(8, 28, 14, 50)} M15 28 V20 M15 4 Q22 12 15 20 Q8 12 15 4 Z`,
    },
    {
        id: 'campfire',
        w: 90,
        h: 60,
        d: `M45 4 Q60 20 52 34 Q64 26 60 14 Q72 30 62 44 H28 Q18 30 30 14 Q26 26 38 34 Q30 20 45 4 Z M10 56 L80 40 M10 40 L80 56`,
    },
    {
        id: 'ladder',
        w: 50,
        h: 130,
        d: `M8 2 V128 M42 2 V128 ${across(8, 42, 14, 16, 8)}`,
    },
    {
        id: 'flag',
        w: 70,
        h: 110,
        d: `M8 2 V108 M8 6 Q24 0 38 8 Q52 16 66 8 V44 Q52 52 38 44 Q24 36 8 42`,
    },
    {
        id: 'gift',
        w: 70,
        h: 70,
        d: `${rect(6, 24, 58, 42)} ${rect(2, 14, 66, 10)} M35 14 V66 M35 14 Q20 0 14 8 Q14 14 35 14 Q50 0 56 8 Q56 14 35 14`,
    },
    {
        id: 'bin',
        w: 60,
        h: 80,
        d: `M4 14 H56 M20 14 V6 H40 V14 M10 14 L14 78 H46 L50 14 M24 24 V68 M36 24 V68`,
    },
]

const food: Omit<ElementDef, 'group'>[] = [
    {
        id: 'apple',
        w: 60,
        h: 66,
        d: `M30 16 Q44 6 54 18 Q58 34 52 52 Q44 66 30 58 Q16 66 8 52 Q2 34 6 18 Q16 6 30 16 Z M30 16 Q30 8 34 2 M32 10 Q40 2 46 6 Q40 12 32 10 Z`,
    },
    {
        id: 'banana',
        w: 80,
        h: 50,
        d: `M6 6 Q14 40 74 34 L76 40 Q14 48 2 8 Z M2 8 L6 6`,
    },
    {
        id: 'bread',
        w: 100,
        h: 50,
        d: `M6 48 V26 Q4 6 30 6 H70 Q96 6 94 26 V48 Z M30 14 L38 24 M50 14 L58 24 M70 14 L78 24`,
    },
    {
        id: 'cake',
        w: 80,
        h: 80,
        d: `${rect(6, 40, 68, 36)} M6 54 Q16 62 26 54 Q36 62 46 54 Q56 62 66 54 Q72 60 74 56 M30 40 V26 M50 40 V26 M30 16 V20 M50 16 V20`,
    },
    {
        id: 'mug',
        w: 70,
        h: 60,
        d: `M6 8 V48 Q6 58 16 58 H40 Q50 58 50 48 V8 Z M50 18 Q66 18 66 30 Q66 42 50 40`,
    },
    {
        id: 'wineGlass',
        w: 40,
        h: 90,
        d: `M6 4 H34 Q36 38 20 44 Q4 38 6 4 Z M20 44 V84 M8 86 H32`,
    },
    {
        id: 'bottle',
        w: 30,
        h: 100,
        d: `M11 2 H19 V24 Q28 32 28 44 V96 H2 V44 Q2 32 11 24 Z M2 56 H28 M2 78 H28`,
    },
    {
        id: 'pizza',
        w: 80,
        h: 80,
        d: `${circle(40, 40, 36)} ${circle(40, 40, 30)} M40 10 V70 M10 40 H70 ${circle(28, 26, 4)} ${circle(54, 30, 4)} ${circle(30, 54, 4)} ${circle(52, 54, 4)}`,
    },
    {
        id: 'burger',
        w: 90,
        h: 70,
        d: `M6 30 Q6 4 45 4 Q84 4 84 30 Z M4 36 Q14 44 24 36 Q34 44 44 36 Q54 44 64 36 Q74 44 86 36 ${rect(6, 42, 78, 10)} M6 56 H84 Q84 66 74 66 H16 Q6 66 6 56 Z`,
    },
    {
        id: 'bowl',
        w: 100,
        h: 52,
        d: `M4 12 H96 Q92 46 50 46 Q8 46 4 12 Z M36 46 L32 50 H68 L64 46 M40 8 Q36 4 40 0 M60 8 Q56 4 60 0`,
    },
    {
        id: 'iceCream',
        w: 50,
        h: 100,
        d: `M8 40 L25 98 L42 40 Z M12 52 H38 M8 40 Q2 30 10 22 Q14 4 25 4 Q36 4 40 22 Q48 30 42 40`,
    },
]

const tech: Omit<ElementDef, 'group'>[] = [
    {
        id: 'phone',
        w: 50,
        h: 90,
        d: `${rect(4, 2, 42, 86)} M4 12 H46 M4 74 H46 ${circle(25, 81, 3)}`,
    },
    {
        id: 'laptop',
        w: 120,
        h: 66,
        d: `${rect(16, 4, 88, 52)} ${rect(22, 10, 76, 40)} M6 56 H114 L118 64 H2 Z`,
    },
    {
        id: 'tv',
        w: 120,
        h: 90,
        d: `${rect(4, 4, 112, 68)} ${rect(10, 10, 100, 56)} M46 72 L40 86 H80 L74 72`,
    },
    {
        id: 'computer',
        w: 120,
        h: 100,
        d: `${rect(4, 4, 112, 66)} M52 70 V84 M68 70 V84 M36 86 H84 ${rect(20, 90, 80, 8)}`,
    },
    {
        id: 'camera',
        w: 100,
        h: 70,
        d: `${rect(4, 16, 92, 50)} M30 16 L38 4 H62 L70 16 ${circle(50, 40, 16)} ${circle(50, 40, 9)} ${rect(76, 22, 12, 6)}`,
    },
    {
        id: 'clapperboard',
        w: 90,
        h: 80,
        d: `${rect(4, 34, 82, 42)} ${rect(4, 26, 82, 8)} M4 26 L82 8 L84 16 L6 34 M22 26 L30 34 M42 26 L50 34 M62 26 L70 34 M28 21 L36 15 M48 17 L56 11 M68 12 L76 7`,
    },
    {
        id: 'microphone',
        w: 40,
        h: 100,
        d: `M8 22 Q8 4 20 4 Q32 4 32 22 V40 Q32 56 20 56 Q8 56 8 40 Z M2 38 Q2 66 20 66 Q38 66 38 38 M20 66 V94 M8 96 H32`,
    },
    {
        id: 'headphones',
        w: 90,
        h: 80,
        d: `M10 50 V44 Q10 6 45 6 Q80 6 80 44 V50 ${rect(4, 48, 16, 28)} ${rect(70, 48, 16, 28)}`,
    },
    {
        id: 'filmLight',
        w: 60,
        h: 130,
        d: `M8 8 H52 L44 40 H16 Z M30 40 V120 M30 120 L8 128 M30 120 L52 128 M30 120 V128`,
    },
    {
        id: 'radio',
        w: 100,
        h: 70,
        d: `${rect(4, 16, 92, 50)} ${circle(30, 41, 16)} M60 30 H86 M60 40 H86 M60 50 H86 M74 16 L88 4`,
    },
]

const withGroup = (
    group: LegacyGroup,
    list: Omit<ElementDef, 'group'>[],
): ElementDef[] => list.map((each) => ({ ...each, group }))

export const LEGACY_GROUPS: readonly LegacyGroup[] = [
    'furniture',
    'vehicles',
    'nature',
    'buildings',
    'props',
    'food',
    'tech',
]

export const LEGACY_ELEMENTS: readonly ElementDef[] = [
    ...withGroup('furniture', furniture),
    ...withGroup('vehicles', vehicles),
    ...withGroup('nature', nature),
    ...withGroup('buildings', buildings),
    ...withGroup('props', props),
    ...withGroup('food', food),
    ...withGroup('tech', tech),
]
