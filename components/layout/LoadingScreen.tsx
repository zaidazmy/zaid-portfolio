'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function LoadingScreen() {
    const [show, setShow] = useState(false)
    const [done, setDone] = useState(false)

    useEffect(() => {
        // Only show once per session
        if (typeof window !== 'undefined') {
            const seen = sessionStorage.getItem('za-loaded')
            if (seen) {
                const doneTimer = window.setTimeout(() => setDone(true), 0)
                return () => window.clearTimeout(doneTimer)
            }
            const showTimer = window.setTimeout(() => setShow(true), 0)
            const timer = setTimeout(() => {
                setShow(false)
                sessionStorage.setItem('za-loaded', '1')
                setTimeout(() => setDone(true), 600)
            }, 1200)
            return () => {
                window.clearTimeout(showTimer)
                clearTimeout(timer)
            }
        }
    }, [])

    if (done) return null

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="fixed inset-0 z-[10000] bg-bg flex flex-col items-center justify-center"
                >
                    {/* Logo */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                        className="font-display text-4xl md:text-5xl text-text tracking-wider mb-8"
                    >
                        ZA
                    </motion.div>

                    {/* Progress bar */}
                    <div className="w-48 h-[2px] bg-border overflow-hidden rounded-full">
                        <motion.div
                            initial={{ width: '0%' }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 1, ease: 'easeInOut' }}
                            className="h-full bg-accent"
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
