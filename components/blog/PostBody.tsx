'use client'

import { useRef } from 'react'
import { ArticleReadingProgress } from './ArticleReadingProgress'

interface PostBodyProps {
    content: string
}

export function PostBody({ content }: PostBodyProps) {
    const articleRef = useRef<HTMLDivElement>(null)

    return (
        <>
            <ArticleReadingProgress articleRef={articleRef} />
            <div
                ref={articleRef}
                className="prose"
                dangerouslySetInnerHTML={{ __html: content }}
            />
        </>
    )
}
