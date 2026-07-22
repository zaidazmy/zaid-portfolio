'use client'

import { useEffect, useRef } from 'react'

export function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null)
    const trailRefs = useRef<HTMLDivElement[]>([])
    const posRef = useRef({ x: 0, y: 0 })
    const targetRef = useRef({ x: 0, y: 0 })
    const trailPositions = useRef(
        Array.from({ length: 3 }, () => ({ x: -100, y: -100 }))
    )
    const isHoveringLink = useRef(false)
    const isHoveringInput = useRef(false)
    const rafRef = useRef<number>(0)

    const lerp = (start: number, end: number, factor: number) =>
        start + (end - start) * factor

    useEffect(() => {
        const animate = () => {
            posRef.current.x = lerp(posRef.current.x, targetRef.current.x, 0.12)
            posRef.current.y = lerp(posRef.current.y, targetRef.current.y, 0.12)

            if (cursorRef.current) {
                cursorRef.current.style.transform = `translate(${posRef.current.x}px, ${posRef.current.y}px)`
            }

            for (let i = trailPositions.current.length - 1; i > 0; i--) {
                trailPositions.current[i].x = lerp(
                    trailPositions.current[i].x,
                    trailPositions.current[i - 1].x,
                    0.15
                )
                trailPositions.current[i].y = lerp(
                    trailPositions.current[i].y,
                    trailPositions.current[i - 1].y,
                    0.15
                )
            }
            trailPositions.current[0].x = lerp(
                trailPositions.current[0].x,
                posRef.current.x,
                0.2
            )
            trailPositions.current[0].y = lerp(
                trailPositions.current[0].y,
                posRef.current.y,
                0.2
            )

            trailRefs.current.forEach((trail, i) => {
                if (trail) {
                    trail.style.transform = `translate(${trailPositions.current[i].x}px, ${trailPositions.current[i].y}px)`
                }
            })

            rafRef.current = requestAnimationFrame(animate)
        }

        const handleMouseMove = (e: MouseEvent) => {
            targetRef.current.x = e.clientX
            targetRef.current.y = e.clientY
        }

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement
            const isLink =
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.closest('a') ||
                target.closest('button')
            const isInput =
                target.tagName === 'INPUT' ||
                target.tagName === 'TEXTAREA' ||
                target.tagName === 'SELECT'

            isHoveringLink.current = !!isLink
            isHoveringInput.current = !!isInput

            if (cursorRef.current) {
                if (isInput) {
                    cursorRef.current.style.width = '2px'
                    cursorRef.current.style.height = '18px'
                    cursorRef.current.style.borderRadius = '0'
                    cursorRef.current.style.mixBlendMode = 'normal'
                    cursorRef.current.innerHTML = ''
                } else if (isLink) {
                    cursorRef.current.style.width = '38px'
                    cursorRef.current.style.height = '38px'
                    cursorRef.current.style.borderRadius = '50%'
                    cursorRef.current.style.mixBlendMode = 'difference'
                    cursorRef.current.innerHTML =
                        '<span style="font-size:8px;font-family:var(--font-jetbrains);text-transform:uppercase;letter-spacing:0.1em;color:#0A0B0A">VIEW</span>'
                } else {
                    cursorRef.current.style.width = '10px'
                    cursorRef.current.style.height = '10px'
                    cursorRef.current.style.borderRadius = '50%'
                    cursorRef.current.style.mixBlendMode = 'normal'
                    cursorRef.current.innerHTML = ''
                }
            }
        }

        window.addEventListener('mousemove', handleMouseMove)
        document.addEventListener('mouseover', handleMouseOver)
        rafRef.current = requestAnimationFrame(animate)

        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            document.removeEventListener('mouseover', handleMouseOver)
            cancelAnimationFrame(rafRef.current)
        }
    }, [])

    if (typeof window !== 'undefined' && 'ontouchstart' in window) {
        return null
    }

    return (
        <>
            {Array.from({ length: 3 }).map((_, i) => (
                <div
                    key={i}
                    ref={(el) => {
                        if (el) trailRefs.current[i] = el
                    }}
                    className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
                    style={{
                        width: `${6 - i}px`,
                        height: `${6 - i}px`,
                        borderRadius: '50%',
                        backgroundColor: '#CDEB45',
                        opacity: 0.3 - i * 0.06,
                    }}
                />
            ))}
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-[width,height,border-radius] duration-200"
                style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    backgroundColor: '#CDEB45',
                }}
            />
        </>
    )
}
