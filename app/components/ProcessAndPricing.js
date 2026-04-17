'use client'

const PILLARS = [
    {
        id: 'design',
        command: 'module: design',
        title: 'עיצוב שמשאיר רושם',
        stats: [
            { label: 'CONVERSION_RATE', value: '+38%' },
            { label: 'BOUNCE_RATE', value: '-52%' },
        ],
        points: [
            'כל דף מעוצב מאפס — אין תבניות, אין קיצורי דרך',
            'היררכיה ויזואלית שמובילה את המבקר לפעולה',
            'טיפוגרפיה, צבע, ורווחים — כל פיקסל עובד בשבילך',
        ],
    },
    {
        id: 'dev',
        command: 'module: development',
        title: 'פיתוח מקצועי ומהיר',
        stats: [
            { label: 'LOAD_TIME', value: '<1.2s' },
            { label: 'LIGHTHOUSE', value: '98/100' },
        ],
        points: [
            'קוד נקי, רספונסיבי, ומותאם לכל מכשיר ודפדפן',
            'מהירות טעינה מיטבית — Google אוהב, לקוחות נשארים',
            'SEO טכני מובנה מהיסוד: מטא, schema, ו-sitemap',
        ],
    },
    {
        id: 'growth',
        command: 'module: growth',
        title: 'כלי לצמיחה עסקית',
        stats: [
            { label: 'AVG_LEADS_INCREASE', value: '+3.2x' },
            { label: 'ROI_TRACKED', value: '100%' },
        ],
        points: [
            'אינטגרציה לאנליטיקס, פיקסל פייסבוק, ו-CRM',
            'A/B testing מובנה לאופטימיזציה מתמשכת',
            'דוחות ביצועים חודשיים — תמיד יודע מה עובד',
        ],
    },
]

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
        cta: './order --starter',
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
        cta: './order --business',
    },
    {
        id: 'pro',
        name: 'PRO',
        price: '₪4,999',
        tag: null,
        features: [
            'פאנל שלם: נחיתה + תודה + A/B',
            'עיצוב מותאם אישית',
            'אינטגרציה לCRM / דיוור',
            'SEO מתקדם + מהירות מיטבית',
            'דוח ביצועים חודשי',
            'ליווי 30 יום לאחר השקה',
        ],
        cta: './order --pro',
    },
]

export default function ProcessAndPricing() {
    return (
        <div className="section" id="process-pricing">
            <div className="pap-layout">

                {/* LEFT: VALUE PILLARS */}
                <div className="pap-left">
                    <div className="pap-block-header">
                        <span className="pap-block-label">// WHY IT WORKS</span>
                        <span className="pap-block-meta">3 modules</span>
                    </div>
                    <div className="pap-process-list">
                        {PILLARS.map((pillar, i) => (
                            <div key={pillar.id} className="pap-step">
                                <div className="pap-step-indicator">
                                    <div className="pap-step-num">{String(i + 1).padStart(2, '0')}</div>
                                    {i < PILLARS.length - 1 && <div className="pap-step-line" />}
                                </div>
                                <div className="pap-step-body">
                                    <div className="pap-step-command">&gt; {pillar.command}</div>
                                    <div className="pap-step-title">{pillar.title}</div>
                                    <div className="pap-pillar-stats">
                                        {pillar.stats.map(s => (
                                            <div key={s.label} className="pap-stat">
                                                <span className="pap-stat-label">{s.label}</span>
                                                <span className="pap-stat-value">{s.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <ul className="pap-pillar-points">
                                        {pillar.points.map((p, j) => (
                                            <li key={j} className="pap-pillar-point">
                                                <span className="pap-point-arrow">›</span>
                                                {p}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* DIVIDER */}
                <div className="pap-divider" />

                {/* RIGHT: PRICING */}
                <div className="pap-right">
                    <div className="pap-block-header">
                        <span className="pap-block-label">// PRICING</span>
                        <span className="pap-block-meta">3 plans</span>
                    </div>
                    <div className="pap-pricing-list">
                        {PLANS.map((plan) => (
                            <div
                                key={plan.id}
                                className={`pap-plan${plan.tag ? ' pap-plan--featured' : ''}`}
                            >
                                <div className="pap-plan-top">
                                    <div className="pap-plan-left">
                                        <div className="pap-plan-name">{plan.name}</div>
                                        {plan.tag && (
                                            <div className="pap-plan-tag">[{plan.tag}]</div>
                                        )}
                                    </div>
                                    <div className="pap-plan-price">{plan.price}</div>
                                </div>
                                <div className="pap-plan-features">
                                    {plan.features.map((f, i) => (
                                        <span key={i} className="pap-plan-feat">
                                            <span className="pap-feat-dot" />
                                            {f}
                                        </span>
                                    ))}
                                </div>
                                <button className="pap-plan-cta">
                                    <span className="pap-cta-prompt">&gt;</span> {plan.cta}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    )
}
