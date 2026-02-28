import Link from 'next/link'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { getServices, getDefaultServices } from '@/lib/queries/services'

export async function ServicesPreview() {
    let services = await getServices()
    if (services.length === 0) {
        services = getDefaultServices().slice(0, 3)
    } else {
        services = services.slice(0, 3)
    }

    return (
        <section className="py-24 md:py-32 border-t border-border">
            <div className="max-w-7xl mx-auto px-6">
                <SectionLabel number="03" text="WHAT I DO" />
                <h2 className="font-heading text-4xl md:text-5xl text-text mt-4 mb-12">
                    Services
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {services.map((service) => (
                        <div
                            key={service.id}
                            className="bg-surface border border-border p-8 hover-glow transition-all duration-300 group"
                        >
                            <div className="text-4xl mb-4">{service.icon || '✦'}</div>
                            <h3 className="font-heading text-xl text-text mb-3 group-hover:text-accent transition-colors">
                                {service.title}
                            </h3>
                            <p className="font-body text-sm text-muted line-clamp-2">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <Link
                        href="/services"
                        className="font-label text-sm uppercase tracking-[0.2em] text-accent hover:text-accent/80 transition-colors"
                    >
                        See All Services →
                    </Link>
                </div>
            </div>
        </section>
    )
}
