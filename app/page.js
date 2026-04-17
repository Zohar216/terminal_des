import Terminal from './components/Terminal'
import HeroSection from './components/HeroSection'
import ProductsSection from './components/ProductsSection'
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
                <ProductsSection />
                <FeaturesSection />
                <CTASection />
            </Terminal>
        </>
    )
}
