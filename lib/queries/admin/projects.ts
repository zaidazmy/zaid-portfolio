'use client'

import { createClient } from '@/lib/supabase/client'
import type { Project } from '@/types'

export async function getAllProjectsAdmin(): Promise<Project[]> {
    const supabase = createClient()
    const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('sort_order', { ascending: true })
    if (error) { console.error(error); return [] }
    return data || []
}

export async function deleteProject(id: string) {
    const supabase = createClient()
    const { error } = await supabase.from('projects').delete().eq('id', id)
    if (error) throw error
}

export async function toggleProjectPublished(id: string, published: boolean) {
    const supabase = createClient()
    const { error } = await supabase.from('projects').update({ published }).eq('id', id)
    if (error) throw error
}

export async function createProject(project: Partial<Project>) {
    const supabase = createClient()
    const { error } = await supabase.from('projects').insert(project)
    if (error) throw error
}

export async function updateProject(id: string, project: Partial<Project>) {
    const supabase = createClient()
    const { error } = await supabase.from('projects').update(project).eq('id', id)
    if (error) throw error
}
