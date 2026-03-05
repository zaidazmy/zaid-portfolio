import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, formatDistanceToNow } from 'date-fns'

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export function formatDate(date: string) {
    return format(new Date(date), 'MMMM d, yyyy')
}

export function formatDateShort(date: string) {
    return format(new Date(date), 'MMM d, yyyy')
}

export function timeAgo(date: string) {
    return formatDistanceToNow(new Date(date), { addSuffix: true })
}

export function generateSlug(text: string) {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
}

export function calculateReadingTime(content: string): number {
    const wordsPerMinute = 200
    const words = content.replace(/<[^>]*>/g, '').split(/\s+/).length
    return Math.ceil(words / wordsPerMinute)
}

export function unpackProjectFormat<T extends { tags?: string[], format?: string }>(project: T): T {
    if (!project) return project
    const formatTag = project.tags?.find(t => t.startsWith('__format:'))
    if (formatTag) {
        project.format = formatTag.replace('__format:', '')
        project.tags = project.tags?.filter(t => !t.startsWith('__format:'))
    }
    return project
}

export function packProjectFormat<T extends { tags?: string[], format?: string }>(data: T): Omit<T, 'format'> {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const payload = { ...data } as any
    if (payload.format) {
        payload.tags = payload.tags || []
        payload.tags = payload.tags.filter((t: string) => !t.startsWith('__format:'))
        payload.tags.push(`__format:${payload.format}`)
    }
    delete payload.format
    return payload
}
