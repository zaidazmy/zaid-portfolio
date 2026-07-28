import { Hero } from '@/components/home/Hero'
import { CapabilitiesMarquee } from '@/components/home/CapabilitiesMarquee'
import { IntroStatement } from '@/components/home/IntroStatement'
import { FeaturedCaseStudies } from '@/components/home/FeaturedCaseStudies'
import { HiraSpotlight } from '@/components/home/HiraSpotlight'
import { SelectedDesignWork } from '@/components/home/SelectedDesignWork'
import { ServicesPreview } from '@/components/home/ServicesPreview'
import { ResearchSpotlight } from '@/components/home/ResearchSpotlight'
import { FeaturedPosts } from '@/components/home/FeaturedPosts'
import { CtaSection } from '@/components/home/CtaSection'

export const revalidate = 60

export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilitiesMarquee />
      <IntroStatement />
      <FeaturedCaseStudies />
      <HiraSpotlight />
      <SelectedDesignWork />
      <ServicesPreview />
      <ResearchSpotlight />
      <FeaturedPosts />
      <CtaSection />
    </>
  )
}
