'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, AlertCircle, Info, Rocket } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Toast as ToastType, ToastType as ToastVariant } from '@/lib/hooks/useToast'

interface ToastContainerProps {
    toasts: ToastType[]
    removeToast: (id: string) => void
}

const icons: Record<ToastVariant, React.ReactNode> = {
    success: <CheckCircle className="w-4 h-4 text-green-400" />,
    error: <AlertCircle className="w-4 h-4 text-red-400" />,
    info: <Info className="w-4 h-4 text-accent" />,
    'easter-egg': <Rocket className="w-4 h-4 text-accent" />,
}

const borderColors: Record<ToastVariant, string> = {
    success: 'border-l-green-400',
    error: 'border-l-red-400',
    info: 'border-l-accent',
    'easter-egg': 'border-l-accent',
}

export function ToastContainer({ toasts, removeToast }: ToastContainerProps) {
    return (
        <div className="fixed bottom-6 right-6 z-[9998] flex flex-col gap-2 max-w-sm">
            <AnimatePresence>
                {toasts.map((toast) => (
                    <motion.div
                        key={toast.id}
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 100 }}
                        transition={{ duration: 0.3 }}
                        className={cn(
                            'flex items-center gap-3 bg-surface border border-border border-l-4 px-4 py-3 rounded-sm shadow-lg',
                            borderColors[toast.type]
                        )}
                    >
                        {icons[toast.type]}
                        <p className="font-body text-sm text-text flex-1">{toast.message}</p>
                        <button
                            onClick={() => removeToast(toast.id)}
                            className="text-muted hover:text-text transition-colors"
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    )
}
