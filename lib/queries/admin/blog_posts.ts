'use client'

import { createClient } from '@/lib/supabase/client'
import type { BlogPost } from '@/types'

export async function getAllPostsAdmin(): Promise<BlogPost[]> {
    const supabase = createClient()
    const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .order('created_at', { ascending: false })
    if (error) { console.error(error); return [] }
    return data || []
}

export async function deletePost(id: string) {
    const supabase = createClient()
    const { error } = await supabase.from('blog_posts').delete().eq('id', id)
    if (error) throw error
}

export async function togglePostPublished(id: string, published: boolean) {
    const supabase = createClient()
    const updates: Record<string, unknown> = { published }
    if (published) updates.published_at = new Date().toISOString()
    const { error } = await supabase.from('blog_posts').update(updates).eq('id', id)
    if (error) throw error
}

export async function createPost(post: Partial<BlogPost>) {
    const supabase = createClient()
    const { error } = await supabase.from('blog_posts').insert(post)
    if (error) throw error
}

export async function updatePost(id: string, post: Partial<BlogPost>) {
    const supabase = createClient()
    const { error } = await supabase.from('blog_posts').update(post).eq('id', id)
    if (error) throw error
}
