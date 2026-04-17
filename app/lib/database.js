import { supabase } from './supabase'
import { PRODUCTS, FEATURES, BANNER_ADS, HERO_MESSAGES } from '../constants/data'

export async function getProducts() {
    if (!supabase) return PRODUCTS

    const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('id', { ascending: true })

    if (error) {
        console.error('Error fetching products:', error)
        return PRODUCTS
    }

    return data || PRODUCTS
}

export async function getProductById(id) {
    if (!supabase) return PRODUCTS.find(p => p.id === Number(id)) || null

    const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()

    if (error) {
        console.error('Error fetching product:', error)
        return PRODUCTS.find(p => p.id === Number(id)) || null
    }

    return data
}

export async function getAllProductIds() {
    if (!supabase) return PRODUCTS.map(p => p.id.toString())

    const { data, error } = await supabase
        .from('products')
        .select('id')

    if (error) {
        console.error('Error fetching product IDs:', error)
        return PRODUCTS.map(p => p.id.toString())
    }

    return data.map(product => product.id.toString())
}

export async function getFeatures() {
    if (!supabase) return FEATURES

    const { data, error } = await supabase
        .from('features')
        .select('*')
        .order('order_index', { ascending: true })

    if (error) {
        console.error('Error fetching features:', error)
        return FEATURES
    }

    return data || FEATURES
}

export async function getBannerAds() {
    if (!supabase) return BANNER_ADS

    const { data, error } = await supabase
        .from('banner_ads')
        .select('text')
        .eq('is_active', true)
        .order('order_index', { ascending: true })

    if (error) {
        console.error('Error fetching banner ads:', error)
        return BANNER_ADS
    }

    return data.map(ad => ad.text) || BANNER_ADS
}

export async function getHeroMessages() {
    if (!supabase) return HERO_MESSAGES

    const { data, error } = await supabase
        .from('hero_messages')
        .select('message')
        .order('order_index', { ascending: true })

    if (error) {
        console.error('Error fetching hero messages:', error)
        return HERO_MESSAGES
    }

    return data.map(msg => msg.message) || HERO_MESSAGES
}

