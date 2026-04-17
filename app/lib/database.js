import { supabase } from './supabase'

export async function getProducts() {
    const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('id', { ascending: true })

    if (error) {
        console.error('Error fetching products:', error)
        return []
    }

    return data || []
}

export async function getProductById(id) {
    const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()

    if (error) {
        console.error('Error fetching product:', error)
        return null
    }

    return data
}

export async function getAllProductIds() {
    const { data, error } = await supabase
        .from('products')
        .select('id')

    if (error) {
        console.error('Error fetching product IDs:', error)
        return []
    }

    return data.map(product => product.id.toString())
}

export async function getFeatures() {
    const { data, error } = await supabase
        .from('features')
        .select('*')
        .order('order_index', { ascending: true })

    if (error) {
        console.error('Error fetching features:', error)
        return []
    }

    return data || []
}

export async function getBannerAds() {
    const { data, error } = await supabase
        .from('banner_ads')
        .select('text')
        .eq('is_active', true)
        .order('order_index', { ascending: true })

    if (error) {
        console.error('Error fetching banner ads:', error)
        return []
    }

    return data.map(ad => ad.text) || []
}

export async function getHeroMessages() {
    const { data, error } = await supabase
        .from('hero_messages')
        .select('message')
        .order('order_index', { ascending: true })

    if (error) {
        console.error('Error fetching hero messages:', error)
        return []
    }

    return data.map(msg => msg.message) || []
}

