import { getBannerAds } from '../lib/database'

export default async function MarqueeBanner() {
    const bannerAds = await getBannerAds()

    if (bannerAds.length === 0) {
        return null
    }

    return (
        <div className="marquee-banner">
            <div className="marquee-content">
                {bannerAds.map((ad, index) => (
                    <span key={index} className="marquee-item">
                        {ad}
                    </span>
                ))}
                {bannerAds.map((ad, index) => (
                    <span key={`duplicate-${index}`} className="marquee-item">
                        {ad}
                    </span>
                ))}
            </div>
        </div>
    )
}
