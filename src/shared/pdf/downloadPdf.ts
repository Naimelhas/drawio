/**
 * Deliver a file made in the browser to the user: the classic blob-URL +
 * `<a download>` click.
 */
export async function downloadPdf(
    bytes: Uint8Array,
    filename: string,
    mimeType: string = 'application/pdf',
): Promise<void> {
    // Ensure BlobPart is backed by ArrayBuffer (not SharedArrayBuffer typing).
    const blobBytes = new Uint8Array(bytes)
    const blob = new Blob([blobBytes], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
}
