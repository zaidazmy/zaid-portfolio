import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

const DEFAULT_PATHS = ['/', '/portfolio', '/blog', '/services']

async function isAuthorized(request: NextRequest) {
    const authHeader = request.headers.get('authorization')
    const token = authHeader?.replace(/^Bearer\s+/i, '')

    if (process.env.REVALIDATE_SECRET && token === process.env.REVALIDATE_SECRET) {
        return true
    }

    const supabase = await createClient()
    const { data, error } = await supabase.auth.getUser()
    if (error || !data.user) return false

    return !process.env.ADMIN_EMAIL || data.user.email === process.env.ADMIN_EMAIL
}

export async function POST(request: NextRequest) {
    if (!(await isAuthorized(request))) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json().catch(() => ({}))
    const paths: string[] = Array.isArray(body.paths)
        ? body.paths.filter((path: unknown): path is string => typeof path === 'string' && path.startsWith('/'))
        : DEFAULT_PATHS

    const uniquePaths = Array.from(new Set(paths.length > 0 ? paths : DEFAULT_PATHS))
    uniquePaths.forEach((path) => revalidatePath(path))

    return NextResponse.json({ success: true, paths: uniquePaths })
}
