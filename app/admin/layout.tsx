'use client'

import { usePathname } from 'next/navigation'
import { AdminSidebar } from '@/components/admin/AdminSidebar'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const isLoginPage = pathname === '/admin/login'

    if (isLoginPage) {
        return <>{children}</>
    }

    return (
        <div className="min-h-screen bg-bg">
            <AdminSidebar />
            <main className="md:ml-60 min-h-screen p-6 md:p-8 pt-16 md:pt-8">
                {children}
            </main>
        </div>
    )
}
