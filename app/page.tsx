import { Hero } from '@/components/home/Hero'
import { CapabilitiesMarquee } from '@/components/home/CapabilitiesMarquee'
import { IntroStatement } from '@/components/home/IntroStatement'
import { FlagshipCase } from '@/components/home/FlagshipCase'
import { SelectedDesignWork } from '@/components/home/SelectedDesignWork'
import { PracticeSpotlight } from '@/components/home/PracticeSpotlight'
import { ResearchSpotlight } from '@/components/home/ResearchSpotlight'
import { SideNotes } from '@/components/home/SideNotes'
import { AboutTeaser } from '@/components/home/AboutTeaser'
import { CtaSection } from '@/components/home/CtaSection'

export const revalidate = 60

/**
 * Order is the argument. The shipped product leads, the two lead-lane pieces
 * of evidence follow, and everything supporting sits underneath — so a
 * recruiter who reads only the top third still gets the whole claim.
 */
export default function HomePage() {
    return (
        <>
            <Hero />
            <CapabilitiesMarquee />
            <IntroStatement />
            <FlagshipCase />
            <SelectedDesignWork />
            <PracticeSpotlight slug="national-conference" label="04 / Event & brand design" />
            <PracticeSpotlight slug="learning-materials" label="05 / Learning design" reverse />
            <ResearchSpotlight />
            <SideNotes />
            <AboutTeaser />
            <CtaSection />
        </>
    )
}
