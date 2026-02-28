'use client'

import { useEffect, useCallback, useRef } from 'react'

const KONAMI_CODE = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA',
]

export function useKonamiCode(onActivate?: () => void) {
    const inputRef = useRef<string[]>([])
    const timeoutRef = useRef<NodeJS.Timeout | null>(null)

    const activate = useCallback(() => {
        const elements = document.querySelectorAll('section, h1, h2, p, img, a')

        elements.forEach((el) => {
            const htmlEl = el as HTMLElement
            const translateX = Math.random() * 400 - 200
            const translateY = -(Math.random() * 400 + 300)
            const rotate = Math.random() * 40 - 20
            const duration = 1.5 + Math.random() * 1.5

            htmlEl.style.transition = `transform ${duration}s cubic-bezier(0.25, 0.46, 0.45, 0.94)`
            htmlEl.style.transform = `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotate}deg)`
        })

        onActivate?.()

        if (timeoutRef.current) clearTimeout(timeoutRef.current)
        timeoutRef.current = setTimeout(() => {
            elements.forEach((el) => {
                const htmlEl = el as HTMLElement
                htmlEl.style.transition = 'transform 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                htmlEl.style.transform = ''
            })
        }, 3500)
    }, [onActivate])

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            inputRef.current.push(e.code)

            if (inputRef.current.length > KONAMI_CODE.length) {
                inputRef.current.shift()
            }

            if (
                inputRef.current.length === KONAMI_CODE.length &&
                inputRef.current.every((key, i) => key === KONAMI_CODE[i])
            ) {
                inputRef.current = []
                activate()
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => {
            window.removeEventListener('keydown', handleKeyDown)
            if (timeoutRef.current) clearTimeout(timeoutRef.current)
        }
    }, [activate])
}
