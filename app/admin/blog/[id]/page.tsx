import { notFound } from 'next/navigation'
import { BlogPostForm } from '@/components/admin/BlogPostForm'
import { createClient } from '@/lib/supabase/server'

type EditBlogRouteProps = {
    params: Promise<{ id: string }>
}

export default async function EditBlogPostPage({ params }: EditBlogRouteProps) {
    const { id } = await params
    const supabase = await createClient()
    const { data: post } = await supabase.from('blog_posts').select('*').eq('id', id).single()
    if (!post) notFound()

    return (
        <div>
            <h1 className="font-display text-4xl text-text mb-8">Edit Post</h1>
            <BlogPostForm post={post} />
        </div>
    )
}
