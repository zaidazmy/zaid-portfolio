import { createClient } from '@/lib/supabase/server'
import { createPublicClient } from '@/lib/supabase/public'
import type { BlogCategory } from '@/types'

export async function getCategories(): Promise<BlogCategory[]> {
    try {
        const supabase = createPublicClient()
        const { data, error } = await supabase
            .from('blog_categories')
            .select('*')
            .order('sort_order', { ascending: true })
        if (error) throw error
        return data || []
    } catch {
        return []
    }
}

export async function getCategoryBySlug(slug: string): Promise<(BlogCategory & { post_count: number }) | null> {
    try {
        const supabase = createPublicClient()
        const { data: category, error } = await supabase
            .from('blog_categories')
            .select('*')
            .eq('slug', slug)
            .single()
        if (error) throw error

        const { count } = await supabase
            .from('blog_posts')
            .select('*', { count: 'exact', head: true })
            .eq('category', slug)
            .eq('published', true)

        return { ...category, post_count: count || 0 }
    } catch {
        return null
    }
}

// Admin
export async function createCategory(data: Partial<BlogCategory>) {
    const supabase = await createClient()
    const { data: result, error } = await supabase
        .from('blog_categories')
        .insert(data)
        .select()
        .single()
    if (error) throw error
    return result
}

export async function updateCategory(id: string, data: Partial<BlogCategory>) {
    const supabase = await createClient()
    const { data: result, error } = await supabase
        .from('blog_categories')
        .update(data)
        .eq('id', id)
        .select()
        .single()
    if (error) throw error
    return result
}

export async function deleteCategory(id: string) {
    const supabase = await createClient()
    const { error } = await supabase.from('blog_categories').delete().eq('id', id)
    if (error) throw error
}
