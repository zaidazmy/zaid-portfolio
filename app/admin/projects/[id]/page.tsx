import { notFound } from 'next/navigation'
import { ProjectForm } from '@/components/admin/ProjectForm'
import { createClient } from '@/lib/supabase/server'
import { unpackProjectFormat } from '@/lib/utils'

export default async function EditProjectPage({ params }: { params: { id: string } }) {
    const id = params.id
    const supabase = await createClient()
    const { data: project } = await supabase.from('projects').select('*').eq('id', id).single()
    if (!project) notFound()

    return (
        <div>
            <h1 className="font-display text-4xl text-text mb-8">Edit Project</h1>
            <ProjectForm project={unpackProjectFormat(project)} />
        </div>
    )
}
