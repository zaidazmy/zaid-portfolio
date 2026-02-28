import { Badge } from '@/components/ui/Badge'
import { ExternalLink } from 'lucide-react'
import type { Project } from '@/types'

interface ProjectMetaProps {
    project: Project
}

export function ProjectMeta({ project }: ProjectMetaProps) {
    return (
        <div className="flex flex-wrap items-center gap-6 py-6 border-b border-accent/30 mb-8">
            {project.client && (
                <div>
                    <span className="font-label text-[10px] uppercase tracking-wider text-muted block mb-1">
                        Client
                    </span>
                    <span className="font-body text-sm text-text">{project.client}</span>
                </div>
            )}
            {project.year && (
                <div>
                    <span className="font-label text-[10px] uppercase tracking-wider text-muted block mb-1">
                        Year
                    </span>
                    <span className="font-body text-sm text-text">{project.year}</span>
                </div>
            )}
            {project.category.length > 0 && (
                <div>
                    <span className="font-label text-[10px] uppercase tracking-wider text-muted block mb-1">
                        Category
                    </span>
                    <div className="flex gap-2">
                        {project.category.map((cat) => (
                            <Badge key={cat} variant="accent">{cat}</Badge>
                        ))}
                    </div>
                </div>
            )}
            {project.live_url && (
                <div className="ml-auto">
                    <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-wider text-accent hover:text-accent/80 transition-colors"
                    >
                        View Live <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                </div>
            )}
        </div>
    )
}
