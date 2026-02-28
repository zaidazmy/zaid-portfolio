import { BlogPostForm } from '@/components/admin/BlogPostForm'

export default function NewBlogPostPage() {
    return (
        <div>
            <h1 className="font-display text-4xl text-text mb-8">New Blog Post</h1>
            <BlogPostForm />
        </div>
    )
}
