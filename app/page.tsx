import { Hero } from '@/components/home/Hero'
import { Stats } from '@/components/home/Stats'
import { FeaturedWork } from '@/components/home/FeaturedWork'
import { FeaturedPosts } from '@/components/home/FeaturedPosts'
import { ServicesPreview } from '@/components/home/ServicesPreview'
import { AboutTeaser } from '@/components/home/AboutTeaser'
import { Testimonials } from '@/components/home/Testimonials'
import { CtaSection } from '@/components/home/CtaSection'

export const revalidate = 60

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <FeaturedWork />
      <FeaturedPosts />
      <ServicesPreview />
      <AboutTeaser />
      <Testimonials />
      <CtaSection />
    </>
  )
}
