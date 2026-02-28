'use client'

import { useKonamiCode } from '@/lib/hooks/useKonamiCode'
import { ToastContainer } from '@/components/ui/Toast'
import { useToast } from '@/lib/hooks/useToast'

export function KonamiProvider() {
    const { toasts, showToast, removeToast } = useToast()

    useKonamiCode(() => {
        showToast('🚀 Gravity disabled. Reality optional.', 'easter-egg')
    })

    return <ToastContainer toasts={toasts} removeToast={removeToast} />
}
