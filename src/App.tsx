import { DrawShotScreen } from '@/features/shot-drawing/ui/advanced/DrawShotScreen'
import { TooltipProvider } from '@/shared/ui'

/** Drawio: the drawing screen, the whole window, and nothing else. */
export function App() {
    return (
        <TooltipProvider>
            <main className="relative h-dvh">
                <DrawShotScreen projectId="drawio" shotId="drawing" />
            </main>
        </TooltipProvider>
    )
}
