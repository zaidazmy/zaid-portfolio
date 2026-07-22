import Image from 'next/image'
import { cn } from '@/lib/utils'

export function CaseGallery({
    images,
    portrait = false,
    title,
}: {
    images: string[]
    portrait?: boolean
    title: string
}) {
    return (
        <div
            className={cn(
                'grid gap-4',
                portrait ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2'
            )}
        >
            {images.map((src, i) => (
                <div
                    key={src}
                    className={cn(
                        'relative overflow-hidden rounded-xl border border-border bg-surface-2',
                        portrait ? 'aspect-[9/16]' : 'aspect-[4/3]'
                    )}
                >
                    <Image
                        src={src}
                        alt={`${title} — screenshot ${i + 1}`}
                        fill
                        sizes={portrait ? '(max-width: 640px) 50vw, 25vw' : '(max-width: 640px) 100vw, 50vw'}
                        className={portrait ? 'object-cover object-top' : 'object-contain p-3'}
                    />
                </div>
            ))}
        </div>
    )
}
