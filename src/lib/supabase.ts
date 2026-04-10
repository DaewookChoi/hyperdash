import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null

// Save wallet address to watchlist
export async function saveWatchAddress(address: string, label?: string) {
  if (!supabase) return null
  const { data, error } = await supabase
    .from('watchlist')
    .upsert({ address: address.toLowerCase(), label, updated_at: new Date().toISOString() })
  if (error) console.error('Supabase error:', error)
  return data
}

// Get watchlist
export async function getWatchlist() {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('watchlist')
    .select('*')
    .order('updated_at', { ascending: false })
    .limit(10)
  if (error) console.error('Supabase error:', error)
  return data || []
}
