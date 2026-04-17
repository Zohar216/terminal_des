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

export default function ProcessSection() {
    return (
        <div className="section" id="process">
            <div className="section-title">// HOW IT WORKS</div>
            <div className="process-list">
                {STEPS.map((step, i) => (
                    <div key={step.step} className="process-item">
                        <div className="process-left">
                            <span className="process-step-num">[{step.step}]</span>
                            <span className="process-command">{step.command}</span>
                        </div>
                        <div className="process-right">
                            <div className="process-title">{step.title}</div>
                            <div className="process-desc">{step.description}</div>
                        </div>
                        {i < STEPS.length - 1 && <div className="process-connector" />}
                    </div>
                ))}
            </div>
        </div>
    )
}
