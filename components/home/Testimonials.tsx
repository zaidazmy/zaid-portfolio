import { SectionLabel } from '@/components/ui/SectionLabel'
import { getTestimonials } from '@/lib/queries/testimonials'
import { TestimonialCards } from './TestimonialCards'
import type { Testimonial } from '@/types'

const fallbackTestimonials: Testimonial[] = [
    {
        id: 'f1',
        name: 'Sarah Mitchell',
        role: 'CEO, Bloom Agency',
        quote: 'Zaid delivered a brand identity that exceeded our expectations. His attention to detail and creative vision transformed our entire company image.',
        avatar_url: '',
        published: true,
        sort_order: 1,
    },
    {
        id: 'f2',
        name: 'Ahmed Hassan',
        role: 'Founder, TechVault',
        quote: 'Working with Zaid was a game-changer. The marketing strategy he built for us increased our leads by 200% in three months.',
        avatar_url: '',
        published: true,
        sort_order: 2,
    },
    {
        id: 'f3',
        name: 'Priya Sharma',
        role: 'Marketing Director, Aura Studio',
        quote: 'His UI/UX work is pristine. Every pixel is intentional. Zaid understands both design and user psychology beautifully.',
        avatar_url: '',
        published: true,
        sort_order: 3,
    },
]

export async function Testimonials() {
    let testimonials = await getTestimonials()
    if (testimonials.length === 0) {
        testimonials = fallbackTestimonials
    }

    return (
        <section className="py-24 md:py-32 border-t border-border relative overflow-hidden">
            {/* Background accent */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
                <div className="absolute top-10 left-1/4 text-[20rem] font-display text-accent leading-none select-none">&ldquo;</div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative">
                <SectionLabel number="04" text="TESTIMONIALS" />
                <h2 className="font-heading text-4xl md:text-5xl text-text mt-4 mb-16">
                    Kind Words
                </h2>
                <TestimonialCards testimonials={testimonials} />
            </div>
        </section>
    )
}
