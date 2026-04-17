import { PRODUCTS } from '../constants/data'

export function getProductById(id) {
    return PRODUCTS.find(product => product.id === parseInt(id))
}

export function getAllProductIds() {
    return PRODUCTS.map(product => product.id.toString())
}

