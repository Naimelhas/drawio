// The drawing kept in this browser (IndexedDB), there again on the next
// visit. Nothing leaves the computer.

export type KeptDrawing = {
    version: number
    sketch: unknown
}

const DATABASE = 'drawio'
const STORE = 'drawings'
const KEY = 'drawing'

/** False where the browser has no storage for them (then each visit
 *  starts on an empty page). */
export function canKeepDrawings(): boolean {
    return typeof indexedDB !== 'undefined'
}

function open(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        if (!canKeepDrawings()) {
            reject(new Error('This browser can’t keep drawings'))
            return
        }
        const request = indexedDB.open(DATABASE, 1)
        request.onupgradeneeded = () => request.result.createObjectStore(STORE)
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(request.error)
    })
}

async function inStore<T>(
    mode: IDBTransactionMode,
    work: (store: IDBObjectStore) => IDBRequest,
): Promise<T> {
    const db = await open()
    try {
        return await new Promise<T>((resolve, reject) => {
            const transaction = db.transaction(STORE, mode)
            const request = work(transaction.objectStore(STORE))
            transaction.oncomplete = () => resolve(request.result as T)
            transaction.onerror = () => reject(transaction.error)
            transaction.onabort = () => reject(transaction.error)
        })
    } finally {
        db.close()
    }
}

/** The drawing kept, or null when there's none yet. */
export async function readKeptDrawing(): Promise<KeptDrawing | null> {
    const kept = await inStore<KeptDrawing | undefined>('readonly', (store) =>
        store.get(KEY),
    )
    return kept ?? null
}

/** Keeps the drawing in place of the one kept before. */
export async function keepDrawing(drawing: KeptDrawing): Promise<void> {
    await inStore('readwrite', (store) => store.put(drawing, KEY))
}
