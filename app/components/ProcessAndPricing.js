'use client'

const STEPS = [
    {
        step: '01',
        command: 'init --discovery',
        title: 'גילוי ואסטרטגיה',
        description: 'שיחת פתיחה להבנת העסק, הקהל, והמטרה. מגדירים יחד את המסר המרכזי ואת פעולת הקריאה לפעולה.',
    },
    {
        step: '02',
        command: 'design --wireframe',
        title: 'עיצוב ואב-טיפוס',
        description: 'בניית מבנה הדף, היררכיית תוכן, ועיצוב ויזואלי. כל קומפוננטה מתוכננת להמרה מקסימלית.',
    },
    {
        step: '03',
        command: 'build --production',
        title: 'פיתוח ובנייה',
        description: 'קוד נקי, מהירות טעינה מיטבית, ועיצוב רספונסיבי לכל מכשיר. SEO מובנה מהיסוד.',
    },
    {
        step: '04',
        command: 'deploy --live',
        title: 'השקה ואופטימיזציה',
        description: 'העלאה לאוויר, חיבור לדומיין, הגדרת אנליטיקס, ומעקב אחר ביצועים ראשוניים.',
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

                {/* LEFT: HOW IT WORKS */}
                <div className="pap-left">
                    <div className="pap-block-header">
                        <span className="pap-block-label">// HOW IT WORKS</span>
                        <span className="pap-block-meta">4 steps</span>
                    </div>
                    <div className="pap-process-list">
                        {STEPS.map((step, i) => (
                            <div key={step.step} className="pap-step">
                                <div className="pap-step-indicator">
                                    <div className="pap-step-num">{step.step}</div>
                                    {i < STEPS.length - 1 && <div className="pap-step-line" />}
                                </div>
                                <div className="pap-step-body">
                                    <div className="pap-step-command">&gt; {step.command}</div>
                                    <div className="pap-step-title">{step.title}</div>
                                    <div className="pap-step-desc">{step.description}</div>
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
