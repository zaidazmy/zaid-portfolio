import { createClient } from '@/lib/supabase/server'
import { createPublicClient } from '@/lib/supabase/public'
import type { BlogPost } from '@/types'

export async function getAllPosts(): Promise<BlogPost[]> {
    try {
        const supabase = createPublicClient()
        const { data, error } = await supabase
            .from('blog_posts')
            .select('*')
            .eq('published', true)
            .order('published_at', { ascending: false })
        if (error) throw error
        return data || []
    } catch {
        return []
    }
}

export async function getFeaturedPosts(): Promise<BlogPost[]> {
    try {
        const supabase = createPublicClient()
        const { data, error } = await supabase
            .from('blog_posts')
            .select('*')
            .eq('published', true)
            .eq('featured', true)
            .order('published_at', { ascending: false })
            .limit(3)
        if (error) throw error
        return data || []
    } catch {
        return []
    }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
    try {
        const supabase = createPublicClient()
        const { data, error } = await supabase
            .from('blog_posts')
            .select('*')
            .eq('slug', slug)
            .eq('published', true)
            .single()
        if (error) throw error
        return data
    } catch {
        return null
    }
}

export async function getAllPostSlugs(): Promise<{ slug: string }[]> {
    try {
        const supabase = createPublicClient()
        const { data, error } = await supabase
            .from('blog_posts')
            .select('slug')
            .eq('published', true)
        if (error) throw error
        return data || []
    } catch {
        return []
    }
}

export async function getPostsByCategory(categorySlug: string): Promise<BlogPost[]> {
    try {
        const supabase = createPublicClient()
        const { data, error } = await supabase
            .from('blog_posts')
            .select('*')
            .eq('published', true)
            .eq('category', categorySlug)
            .order('published_at', { ascending: false })
        if (error) throw error
        return data || []
    } catch {
        return []
    }
}

export async function getRelatedPosts(
    postId: string,
    category: string | undefined,
    limit = 3
): Promise<BlogPost[]> {
    try {
        const supabase = createPublicClient()
        let query = supabase
            .from('blog_posts')
            .select('*')
            .eq('published', true)
            .neq('id', postId)
            .limit(limit)

        if (category) {
            query = query.eq('category', category)
        }

        const { data, error } = await query.order('published_at', { ascending: false })
        if (error) throw error
        return data || []
    } catch {
        return []
    }
}

export async function getAdjacentPosts(currentPublishedAt: string) {
    try {
        const supabase = createPublicClient()
        const [prevResult, nextResult] = await Promise.all([
            supabase
                .from('blog_posts')
                .select('slug, title')
                .eq('published', true)
                .lt('published_at', currentPublishedAt)
                .order('published_at', { ascending: false })
                .limit(1)
                .single(),
            supabase
                .from('blog_posts')
                .select('slug, title')
                .eq('published', true)
                .gt('published_at', currentPublishedAt)
                .order('published_at', { ascending: true })
                .limit(1)
                .single(),
        ])
        return {
            prev: prevResult.data || null,
            next: nextResult.data || null,
        }
    } catch {
        return { prev: null, next: null }
    }
}

export async function incrementViews(slug: string) {
    try {
        const supabase = createPublicClient()
        await supabase.rpc('increment_blog_views', { post_slug: slug })
    } catch {
        // Silently fail
    }
}

// Admin queries
export async function getAllPostsAdmin(): Promise<BlogPost[]> {
    try {
        const supabase = await createClient()
        const { data, error } = await supabase
            .from('blog_posts')
            .select('*')
            .order('created_at', { ascending: false })
        if (error) throw error
        return data || []
    } catch {
        return []
    }
}

export async function createPost(postData: Partial<BlogPost>) {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('blog_posts')
        .insert(postData)
        .select()
        .single()
    if (error) throw error
    return data
}

export async function updatePost(id: string, postData: Partial<BlogPost>) {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('blog_posts')
        .update({ ...postData, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single()
    if (error) throw error
    return data
}

export async function deletePost(id: string) {
    const supabase = await createClient()
    const { error } = await supabase.from('blog_posts').delete().eq('id', id)
    if (error) throw error
}

export async function togglePostPublished(id: string, published: boolean) {
    const supabase = await createClient()
    const updateData: Record<string, unknown> = { published }
    if (published) {
        // Set published_at only when first publishing
        const { data: post } = await supabase
            .from('blog_posts')
            .select('published_at')
            .eq('id', id)
            .single()
        if (post && !post.published_at) {
            updateData.published_at = new Date().toISOString()
        }
    }
    const { error } = await supabase
        .from('blog_posts')
        .update(updateData)
        .eq('id', id)
    if (error) throw error
}
