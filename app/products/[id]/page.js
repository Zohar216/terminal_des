import { getProductById, getAllProductIds } from '../../lib/database'
import Terminal from '../../components/Terminal'
import ProductDetails from '../../components/ProductDetails'
import MarqueeBanner from '../../components/MarqueeBanner'

export async function generateStaticParams() {
    const ids = await getAllProductIds()
    return ids.map((id) => ({
        id: id,
    }))
}

export default async function ProductPage({ params }) {
    const product = await getProductById(parseInt(params.id))

    return (
        <>
            <MarqueeBanner />
            <Terminal>
                <ProductDetails product={product} />
            </Terminal>
        </>
    )
}
