import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import { getSupabaseConfig } from './config'

export function createPublicClient() {
    const { url, anonKey } = getSupabaseConfig()

    return createSupabaseClient(url, anonKey, {
        auth: {
            autoRefreshToken: false,
            detectSessionInUrl: false,
            persistSession: false,
        },
    })
}
