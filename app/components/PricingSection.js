'use client'

const PLANS = [
    {
        id: 'starter',
        name: 'STARTER',
        price: '₪1,499',
        tag: null,
        features: [
            'דף נחיתה אחד',
            'עיצוב מותאם אישית',
            'רספונסיבי לכל מכשיר',
            'טופס יצירת קשר',
            'מסירה תוך 5-7 ימים',
        ],
        cta: '> ./order --starter',
    },
    {
        id: 'business',
        name: 'BUSINESS',
        price: '₪2,999',
        tag: 'MOST_POPULAR',
        features: [
            'דף נחיתה + דף תודה',
            'עיצוב מותאם אישית',
            'חיבור לכלי אנליטיקס',
            'טופס עם אינטגרציה למייל',
            'אופטימיזציית SEO בסיסית',
            'מסירה תוך 7-10 ימים',
        ],
        cta: '> ./order --business',
    },
    {
        id: 'pro',
        name: 'PRO',
        price: '₪4,999',
        tag: null,
        features: [
            'פאנל שלם: נחיתה + תודה + A/B',
            'עיצוב מותאם אישית',
            'אינטגרציה מלאה לCRM / דיוור',
            'SEO מתקדם + מהירות מיטבית',
            'דוח ביצועים חודשי',
            'ליווי 30 יום לאחר השקה',
        ],
        cta: '> ./order --pro',
    },
]

export default function PricingSection() {
    return (
        <div className="section" id="pricing">
            <div className="section-title">// PRICING</div>
            <div className="pricing-grid">
                {PLANS.map((plan) => (
                    <div
                        key={plan.id}
                        className={`pricing-card${plan.tag ? ' pricing-card--featured' : ''}`}
                    >
                        {plan.tag && (
                            <div className="pricing-tag">[{plan.tag}]</div>
                        )}
                        <div className="pricing-name">{plan.name}</div>
                        <div className="pricing-price">{plan.price}</div>
                        <div className="pricing-divider" />
                        <ul className="pricing-features">
                            {plan.features.map((f, i) => (
                                <li key={i} className="pricing-feature-item">
                                    <span className="pricing-check">&gt;&nbsp;</span>
                                    {f}
                                </li>
                            ))}
                        </ul>
                        <button className="pricing-cta">{plan.cta}</button>
                    </div>
                ))}
            </div>
        </div>
    )
}
