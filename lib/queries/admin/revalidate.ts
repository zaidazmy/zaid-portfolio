'use client'

export async function revalidateSite(paths: string[]) {
    const response = await fetch('/api/revalidate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paths }),
    })

    if (!response.ok) {
        const result = await response.json().catch(() => ({}))
        throw new Error(result.error || 'Content saved, but the public site could not be refreshed.')
    }
}
