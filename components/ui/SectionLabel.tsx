interface SectionLabelProps {
    number: string
    text: string
}

export function SectionLabel({ number, text }: SectionLabelProps) {
    return (
        <div className="section-label mb-6">
            <span className="font-label text-[11px] uppercase tracking-[0.3em] text-muted">
                {number} / {text}
            </span>
        </div>
    )
}
