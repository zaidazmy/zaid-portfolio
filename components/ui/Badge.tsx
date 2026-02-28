import { cn } from '@/lib/utils'

interface BadgeProps {
    children: React.ReactNode
    variant?: 'default' | 'accent'
    className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
    return (
        <span
            className={cn(
                'inline-block px-2.5 py-1 font-label text-[11px] uppercase tracking-[0.15em] rounded-sm',
                variant === 'default' && 'bg-surface-2 text-muted',
                variant === 'accent' && 'bg-accent/20 text-accent',
                className
            )}
        >
            {children}
        </span>
    )
}
