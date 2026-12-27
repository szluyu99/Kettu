import { createContext } from 'react'

/** Only the file pane knows the path and which composer belongs to this preview. */
export const FileQuoteContext = createContext<((text: string) => void) | null>(null)
