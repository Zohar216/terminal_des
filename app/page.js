import Terminal from './components/Terminal'
import HeroSection from './components/HeroSection'
import ProcessAndPricing from './components/ProcessAndPricing'
import FeaturesSection from './components/FeaturesSection'
import CTASection from './components/CTASection'
import MarqueeBanner from './components/MarqueeBanner'
import { getHeroMessages } from './lib/database'

export default async function Home() {
    const heroMessages = await getHeroMessages()

    return (
        <>
            <MarqueeBanner />
            <Terminal>
                <HeroSection messages={heroMessages} />
                <ProcessAndPricing />
                <FeaturesSection />
                <CTASection />
            </Terminal>
        </>
    )
}
