import { createClient } from '@/lib/supabase/client'
import type { Project } from '@/types'
import { packProjectFormat, unpackProjectFormat } from '@/lib/utils'
import { revalidateSite } from './revalidate'

export async function getAllProjectsAdmin(): Promise<Project[]> {
    const supabase = createClient()
    const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('sort_order', { ascending: true })
    if (error) throw error
    return (data || []).map(unpackProjectFormat)
}

export async function deleteProject(id: string) {
    const supabase = createClient()
    const { error } = await supabase.from('projects').delete().eq('id', id)
    if (error) throw error
    await revalidateSite(['/', '/portfolio'])
}

export async function toggleProjectPublished(id: string, published: boolean) {
    const supabase = createClient()
    const { error } = await supabase.from('projects').update({ published }).eq('id', id)
    if (error) throw error
    await revalidateSite(['/', '/portfolio'])
}

export async function createProject(project: Partial<Project>) {
    const supabase = createClient()
    const { error } = await supabase.from('projects').insert(packProjectFormat(project))
    if (error) throw error
    await revalidateSite(['/', '/portfolio', project.slug ? `/portfolio/${project.slug}` : '/portfolio'])
}

export async function updateProject(id: string, project: Partial<Project>) {
    const supabase = createClient()
    const { error } = await supabase.from('projects').update(packProjectFormat(project)).eq('id', id)
    if (error) throw error
    await revalidateSite(['/', '/portfolio', project.slug ? `/portfolio/${project.slug}` : '/portfolio'])
}
