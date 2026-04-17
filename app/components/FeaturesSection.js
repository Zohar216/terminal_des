import { getFeatures } from '../lib/database'
import FeatureItem from './FeatureItem'

export default async function FeaturesSection() {
    const features = await getFeatures()

    return (
        <div className="section">
            <div className="section-title">// WHY CHOOSE US</div>
            <div className="features-list">
                {features.map((feature) => (
                    <FeatureItem key={feature.id} feature={feature} />
                ))}
            </div>
        </div>
    )
}
