import { notFound } from 'next/navigation'
import { ProjectForm } from '@/components/admin/ProjectForm'
import { createClient } from '@/lib/supabase/server'

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const supabase = await createClient()
    const { data: project } = await supabase.from('projects').select('*').eq('id', id).single()
    if (!project) notFound()

    return (
        <div>
            <h1 className="font-display text-4xl text-text mb-8">Edit Project</h1>
            <ProjectForm project={project} />
        </div>
    )
}
