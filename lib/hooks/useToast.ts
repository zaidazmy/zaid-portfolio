'use client'

import { useState, useCallback, useRef, useEffect } from 'react'

export type ToastType = 'success' | 'error' | 'info' | 'easter-egg'

export interface Toast {
    id: string
    message: string
    type: ToastType
}

export function useToast() {
    const [toasts, setToasts] = useState<Toast[]>([])
    const timersRef = useRef<Map<string, NodeJS.Timeout>>(new Map())

    const removeToast = useCallback((id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
        const timer = timersRef.current.get(id)
        if (timer) {
            clearTimeout(timer)
            timersRef.current.delete(id)
        }
    }, [])

    const showToast = useCallback(
        (message: string, type: ToastType = 'info') => {
            const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
            const toast: Toast = { id, message, type }
            setToasts((prev) => [...prev, toast])

            const timer = setTimeout(() => {
                removeToast(id)
            }, 3000)

            timersRef.current.set(id, timer)
            return id
        },
        [removeToast]
    )

    useEffect(() => {
        const timers = timersRef.current
        return () => {
            timers.forEach((timer) => clearTimeout(timer))
        }
    }, [])

    return { toasts, showToast, removeToast }
}
