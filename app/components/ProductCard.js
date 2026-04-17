'use client'

import Link from 'next/link'

export default function ProductCard({ product, index }) {
    return (
        <Link href={`/products/${product.id}`} className="product-card">
            <div className="product-placeholder">[PACKAGE {index}]</div>
            <div className="product-name">{product.name}</div>
            <div className="product-price">{product.price}</div>
            <div className="product-description">{product.description}</div>
        </Link>
    )
}
