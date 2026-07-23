import { createClient } from '@/lib/supabase/server'
import { createPublicClient } from '@/lib/supabase/public'
import type { Project } from '@/types'
import { unpackProjectFormat, packProjectFormat } from '@/lib/utils'
import fallbackData from '@/lib/data/projects-fallback.json'

// Static snapshot of the published portfolio, recovered from the DB.
// Used whenever the live Supabase call returns nothing (unreachable / missing
// env vars), so the design portfolio always renders.
const FALLBACK_PROJECTS: Project[] = (fallbackData as unknown as Project[])
    .map(unpackProjectFormat)
    .filter((p) => p.published)
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))

export async function getAllProjects(): Promise<Project[]> {
    try {
        const supabase = createPublicClient()
        const { data, error } = await supabase
            .from('projects')
            .select('*')
            .eq('published', true)
            .order('sort_order', { ascending: true })
        if (error) throw error
        const list = (data || []).map(unpackProjectFormat)
        return list.length > 0 ? list : FALLBACK_PROJECTS
    } catch {
        return FALLBACK_PROJECTS
    }
}

export async function getFeaturedProjects(): Promise<Project[]> {
    try {
        const supabase = createPublicClient()
        const { data, error } = await supabase
            .from('projects')
            .select('*')
            .eq('published', true)
            .eq('featured', true)
            .order('sort_order', { ascending: true })
            .limit(3)
        if (error) throw error
        const list = (data || []).map(unpackProjectFormat)
        if (list.length > 0) return list
        const feat = FALLBACK_PROJECTS.filter((p) => p.featured)
        return (feat.length > 0 ? feat : FALLBACK_PROJECTS).slice(0, 3)
    } catch {
        const feat = FALLBACK_PROJECTS.filter((p) => p.featured)
        return (feat.length > 0 ? feat : FALLBACK_PROJECTS).slice(0, 3)
    }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
    try {
        const supabase = createPublicClient()
        const { data, error } = await supabase
            .from('projects')
            .select('*')
            .eq('slug', slug)
            .eq('published', true)
            .single()
        if (error) throw error
        return unpackProjectFormat(data)
    } catch {
        return FALLBACK_PROJECTS.find((p) => p.slug === slug) ?? null
    }
}

export async function getAllProjectSlugs(): Promise<{ slug: string }[]> {
    try {
        const supabase = createPublicClient()
        const { data, error } = await supabase
            .from('projects')
            .select('slug')
            .eq('published', true)
        if (error) throw error
        if (data && data.length > 0) return data
        return FALLBACK_PROJECTS.map((p) => ({ slug: p.slug }))
    } catch {
        return FALLBACK_PROJECTS.map((p) => ({ slug: p.slug }))
    }
}

export async function getAdjacentProjects(currentSortOrder: number) {
    try {
        const supabase = createPublicClient()
        const [prevResult, nextResult] = await Promise.all([
            supabase
                .from('projects')
                .select('slug, title')
                .eq('published', true)
                .lt('sort_order', currentSortOrder)
                .order('sort_order', { ascending: false })
                .limit(1)
                .single(),
            supabase
                .from('projects')
                .select('slug, title')
                .eq('published', true)
                .gt('sort_order', currentSortOrder)
                .order('sort_order', { ascending: true })
                .limit(1)
                .single(),
        ])
        if (prevResult.data || nextResult.data) {
            return { prev: prevResult.data || null, next: nextResult.data || null }
        }
        throw new Error('empty')
    } catch {
        const prev = [...FALLBACK_PROJECTS].reverse().find((p) => (p.sort_order ?? 0) < currentSortOrder)
        const next = FALLBACK_PROJECTS.find((p) => (p.sort_order ?? 0) > currentSortOrder)
        return {
            prev: prev ? { slug: prev.slug, title: prev.title } : null,
            next: next ? { slug: next.slug, title: next.title } : null,
        }
    }
}

// Admin queries
export async function getAllProjectsAdmin(): Promise<Project[]> {
    try {
        const supabase = await createClient()
        const { data, error } = await supabase
            .from('projects')
            .select('*')
            .order('sort_order', { ascending: true })
        if (error) throw error
        return (data || []).map(unpackProjectFormat)
    } catch {
        return []
    }
}

export async function createProject(projectData: Partial<Project>) {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('projects')
        .insert(packProjectFormat(projectData))
        .select()
        .single()
    if (error) throw error
    return unpackProjectFormat(data)
}

export async function updateProject(id: string, projectData: Partial<Project>) {
    const supabase = await createClient()
    const payload = packProjectFormat(projectData)
    const { data, error } = await supabase
        .from('projects')
        .update({ ...payload, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single()
    if (error) throw error
    return unpackProjectFormat(data)
}

export async function deleteProject(id: string) {
    const supabase = await createClient()
    const { error } = await supabase.from('projects').delete().eq('id', id)
    if (error) throw error
}

export async function updateProjectSortOrder(id: string, sortOrder: number) {
    const supabase = await createClient()
    const { error } = await supabase
        .from('projects')
        .update({ sort_order: sortOrder })
        .eq('id', id)
    if (error) throw error
}

export async function toggleProjectPublished(id: string, published: boolean) {
    const supabase = await createClient()
    const { error } = await supabase
        .from('projects')
        .update({ published })
        .eq('id', id)
    if (error) throw error
}
