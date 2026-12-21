import {
    useEffect,
    useEffectEvent,
    useRef,
    useState,
    type ReactNode,
} from 'react'
import { useTranslation } from 'react-i18next'
import { ImageIcon, LinkIcon } from '@phosphor-icons/react'
import { toast } from 'sonner'

import { cn } from '@/shared/lib/utils.ts'
import { PzazButton } from '../pzaz-button/pzaz-button'
import { PzazInput } from '../pzaz-input/pzaz-input'

const ACCEPTED_TYPES = ['image/png', 'image/jpeg', 'image/webp']
const MAX_BYTES = 10 * 1024 * 1024

/** The panel's grey frame, for wrappers that hold it along with more. */
export const pzazImageUploadFrame = 'rounded-xl border border-line bg-paper p-3'

// Open panels, newest last: a paste goes only to the newest one.
const openPanels: symbol[] = []

export interface PzazImageUploadPanelProps {
    id?: string
    /** A checked PNG/JPG/WEBP file up to 10 MB (picked, dropped or pasted). */
    onFile: (file: File) => void
    /** When given, several files can be picked or dropped at once: the
     *  checked ones arrive here together (one file still goes to `onFile`). */
    onFiles?: (files: File[]) => void
    /** A trimmed https:// link to an image. Without it the link row is
     *  hidden. */
    onLink?: (url: string) => void
    disabled?: boolean
    /** Drop the panel's own grey frame, for when it sits inside one. */
    embedded?: boolean
    /** Shown beside the drop area, on its right (e.g. a remove action). */
    aside?: ReactNode
    /** Size of the "Choose from your device" button (default small). */
    chooseButtonSize?: 'small' | 'medium'
    className?: string
}

/**
 * Upload panel: drop a picture, pick one from the device, paste one (from
 * anywhere on the page while the panel is open) or paste a link to one.
 * Wrong files and non-https links are refused with a toast.
 */
export function PzazImageUploadPanel({
    id,
    onFile,
    onFiles,
    onLink,
    disabled,
    embedded = false,
    aside,
    chooseButtonSize = 'small',
    className,
}: PzazImageUploadPanelProps) {
    const { t } = useTranslation('common')
    const fileInput = useRef<HTMLInputElement>(null)
    const [dragging, setDragging] = useState(false)
    const [link, setLink] = useState('')

    const isAccepted = (file: File) =>
        ACCEPTED_TYPES.includes(file.type) && file.size <= MAX_BYTES
    const wrongFile = () =>
        toast.error(
            t(
                'imageUpload.wrong-file',
                'Choose a PNG, JPG or WEBP image up to 10 MB.',
            ),
        )

    const handleFile = (file: File | undefined) => {
        if (!file || disabled) return
        if (!isAccepted(file)) {
            wrongFile()
            return
        }
        onFile(file)
    }

    // Several picked or dropped (with `onFiles`): the wrong ones are left
    // out with the same toast.
    const handleFiles = (list: FileList | null | undefined) => {
        const files = Array.from(list ?? [])
        if (!onFiles || files.length < 2) {
            handleFile(files[0])
            return
        }
        if (disabled) return
        const accepted = files.filter(isAccepted)
        if (accepted.length < files.length) wrongFile()
        if (accepted.length === 1) onFile(accepted[0])
        else if (accepted.length > 1) onFiles(accepted)
    }

    const handleLink = () => {
        const url = link.trim()
        if (!url || disabled || !onLink) return
        if (!url.startsWith('https://')) {
            toast.error(
                t(
                    'imageUpload.link-https',
                    'Image links must start with https://',
                ),
            )
            return
        }
        setLink('')
        onLink(url)
    }

    // Paste a copied picture anywhere while the panel is open (the newest
    // panel, if several are); plain text pastes are left alone.
    const onPaste = useEffectEvent((event: ClipboardEvent) => {
        const file = Array.from(event.clipboardData?.files ?? []).find((f) =>
            f.type.startsWith('image/'),
        )
        if (!file) return
        event.preventDefault()
        handleFile(file)
    })
    useEffect(() => {
        const self = Symbol('image-upload-panel')
        openPanels.push(self)
        const listener = (event: ClipboardEvent) => {
            if (openPanels.at(-1) === self) onPaste(event)
        }
        document.addEventListener('paste', listener)
        return () => {
            openPanels.splice(openPanels.indexOf(self), 1)
            document.removeEventListener('paste', listener)
        }
    }, [])

    const fileInputId = `${id ?? 'image-upload'}-file`

    return (
        <div
            id={id}
            className={cn(
                'flex flex-col gap-3',
                !embedded && pzazImageUploadFrame,
                className,
            )}
        >
            <PzazInput
                ref={fileInput}
                id={fileInputId}
                type="file"
                accept={ACCEPTED_TYPES.join(',')}
                multiple={Boolean(onFiles)}
                className="hidden"
                tabIndex={-1}
                aria-hidden
                onChange={(event) => {
                    const files = event.target.files
                    handleFiles(files)
                    event.target.value = ''
                }}
            />

            <div className="flex items-stretch gap-3">
                <label
                    htmlFor={fileInputId}
                    onDragOver={(event) => {
                        event.preventDefault()
                        setDragging(true)
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={(event) => {
                        event.preventDefault()
                        setDragging(false)
                        handleFiles(event.dataTransfer.files)
                    }}
                    className={cn(
                        'flex min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed p-6 text-center transition-colors',
                        dragging
                            ? 'border-purple bg-lilac'
                            : 'border-purple-soft bg-white',
                    )}
                >
                    <ImageIcon size={32} className="text-purple" aria-hidden />
                    <span className="text-body text-text">
                        {t(
                            'imageUpload.drop-or-paste',
                            'Drag and drop an image here, or paste one',
                        )}
                    </span>
                    <span className="text-small text-text-muted">
                        {t(
                            'imageUpload.drop-limits',
                            'PNG, JPG or WEBP, up to 10 MB',
                        )}
                    </span>
                    <PzazButton
                        variant="outlined"
                        size={chooseButtonSize}
                        className="mt-1"
                        disabled={disabled}
                        onClick={(event) => {
                            // Not via the label: one click would open the
                            // dialog twice.
                            event.preventDefault()
                            fileInput.current?.click()
                        }}
                    >
                        {t(
                            'imageUpload.choose-file',
                            'Choose from your device',
                        )}
                    </PzazButton>
                </label>
                {aside}
            </div>

            {onLink && (
                <>
                    <div className="flex items-center gap-2 text-small text-text-muted">
                        <span className="h-px flex-1 bg-line" />
                        {t('imageUpload.or', 'or')}
                        <span className="h-px flex-1 bg-line" />
                    </div>

                    <form
                        className="flex items-center gap-2"
                        onSubmit={(event) => {
                            event.preventDefault()
                            handleLink()
                        }}
                    >
                        <PzazInput
                            type="url"
                            value={link}
                            maxLength={2000}
                            aria-label={t(
                                'imageUpload.link',
                                'Link to an image',
                            )}
                            placeholder={t(
                                'imageUpload.link-placeholder',
                                'Paste a link, e.g. https://…/image.jpg',
                            )}
                            className="min-w-0 flex-1"
                            onChange={(e) => setLink(e.target.value)}
                        />
                        <PzazButton
                            type="submit"
                            variant="outlined"
                            size="medium"
                            leftIcon={<LinkIcon aria-hidden />}
                            disabled={!link.trim() || disabled}
                        >
                            {t('imageUpload.use-link', 'Add')}
                        </PzazButton>
                    </form>
                </>
            )}
        </div>
    )
}
