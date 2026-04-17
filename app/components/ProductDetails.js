'use client'

import Link from 'next/link'
import TerminalLine from './TerminalLine'

export default function ProductDetails({ product }) {
    if (!product) {
        return (
            <div className="section">
                <TerminalLine>ERROR: Service package not found</TerminalLine>
                <Link href="/" className="cta-button" style={{ display: 'inline-block', marginTop: '20px' }}>
                    RETURN TO HOME
                </Link>
            </div>
        )
    }

    return (
        <>
            <div className="section">
                <TerminalLine>LOADING SERVICE DATA...</TerminalLine>
                <TerminalLine>PACKAGE ID: {product.id}</TerminalLine>
            </div>

            <div className="section">
                <div className="section-title">// PACKAGE DETAILS</div>
                <div className="product-details-container">
                    <div className="product-image-placeholder">
                        [PACKAGE PREVIEW {product.id}]
                    </div>
                    <div className="product-info">
                        <div className="product-name-large">{product.name}</div>
                        <div className="product-price-large">{product.price}</div>
                        <div className="product-description-large">{product.description}</div>
                        
                        <div className="product-specs">
                            <TerminalLine showPrompt={false}>
                                <div className="spec-item">
                                    <span className="spec-label">STATUS:</span> AVAILABLE
                                </div>
                            </TerminalLine>
                            <TerminalLine showPrompt={false}>
                                <div className="spec-item">
                                    <span className="spec-label">DELIVERY:</span> 7-14 BUSINESS DAYS
                                </div>
                            </TerminalLine>
                            <TerminalLine showPrompt={false}>
                                <div className="spec-item">
                                    <span className="spec-label">REVISIONS:</span> UNLIMITED
                                </div>
                            </TerminalLine>
                        </div>

                        <button className="cta-button" style={{ marginTop: '30px' }}>
                            ORDER NOW
                        </button>
                    </div>
                </div>
            </div>

            <div className="section">
                <Link href="/" className="cta-button" style={{ display: 'inline-block' }}>
                    ← BACK TO PACKAGES
                </Link>
            </div>
        </>
    )
}
