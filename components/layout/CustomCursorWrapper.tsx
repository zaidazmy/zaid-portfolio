'use client'

import dynamic from 'next/dynamic'

export const CustomCursorWrapper = dynamic(
    () => import('./CustomCursor').then(m => m.CustomCursor),
    { ssr: false }
)
