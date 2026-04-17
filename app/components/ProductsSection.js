import { getProducts } from '../lib/database'
import ProductCard from './ProductCard'

export default async function ProductsSection() {
    const products = await getProducts()

    return (
        <div className="section" id="products">
            <div className="section-title">// PRICING PACKAGES</div>
            <div className="products-grid">
                {products.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index + 1} />
                ))}
            </div>
        </div>
    )
}
