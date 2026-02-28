import { cn } from '@/lib/utils'

interface ImagePlaceholderProps {
    aspectRatio?: string
    initials?: string
    className?: string
    icon?: React.ReactNode
}

export function ImagePlaceholder({
    aspectRatio = '16/9',
    initials = 'ZA',
    className,
    icon,
}: ImagePlaceholderProps) {
    return (
        <div
            className={cn(
                'relative flex items-center justify-center bg-gradient-to-br from-surface to-surface-2 border border-accent/20',
                className
            )}
            style={{ aspectRatio }}
        >
            {icon || (
                <span className="font-display text-4xl text-accent/40">{initials}</span>
            )}
        </div>
    )
}
