'use client'

import TerminalLine from './TerminalLine'

export default function CTASection() {
    const handleClick = () => {
        const productsSection = document.getElementById('products')
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <div className="section">
            <div className="cta-container">
                <TerminalLine>READY TO LAUNCH YOUR BUSINESS?</TerminalLine>
                <button className="cta-button" onClick={handleClick}>
                    GET STARTED
                </button>
            </div>
        </div>
    )
}
