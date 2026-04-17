import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://bavjyrujupkxymxspyxr.supabase.co'
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_KEY

if (!supabaseKey) {
    console.warn('[v0] Missing Supabase key. Falling back to static data.')
}

export const supabase = supabaseKey
    ? createClient(supabaseUrl, supabaseKey)
    : null

