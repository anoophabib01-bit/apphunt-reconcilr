import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://127.0.0.1:54321'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

let cachedClient: ReturnType<typeof createClient> | null = null

export async function getSupabase() {
  if (typeof window !== 'undefined') {
    return supabase
  }
  if (!cachedClient) {
    cachedClient = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
      },
    })
  }
  return cachedClient
}

export type Profile = {
  id: string
  email: string
  full_name: string | null
  created_at: string
}

export type Reconciliation = {
  id: string
  user_id: string
  name: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  total_transactions: number
  matched_count: number
  unmatched_count: number
  created_at: string
}

export type Transaction = {
  id: string
  reconciliation_id: string
  user_id: string
  date: string
  processor: string
  processor_amount: number
  bank_amount: number | null
  status: 'matched' | 'unmatched' | 'partial'
  notes: string | null
  created_at: string
}
