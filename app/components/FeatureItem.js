export default function FeatureItem({ feature }) {
    return (
        <div className="feature-item">
            <div className="feature-title">{feature.title}</div>
            <div className="feature-text">{feature.text}</div>
        </div>
    )
}

