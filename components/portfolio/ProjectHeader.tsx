interface ProjectHeaderProps {
    title: string
    tagline?: string
}

export function ProjectHeader({ title, tagline }: ProjectHeaderProps) {
    return (
        <div className="mb-8">
            <h1 className="font-display text-5xl md:text-7xl text-text mb-4">{title}</h1>
            {tagline && (
                <p className="font-heading text-xl md:text-2xl italic text-muted">{tagline}</p>
            )}
        </div>
    )
}
