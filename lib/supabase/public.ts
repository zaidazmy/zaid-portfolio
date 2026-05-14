import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import { getSupabaseConfig } from './config'

const PUBLIC_DATA_REVALIDATE_SECONDS = 60

type NextFetchInit = RequestInit & {
    next?: {
        revalidate?: number
    }
}

export function createPublicClient() {
    const { url, anonKey } = getSupabaseConfig()

    return createSupabaseClient(url, anonKey, {
        auth: {
            autoRefreshToken: false,
            detectSessionInUrl: false,
            persistSession: false,
        },
        global: {
            fetch: (input, init) => {
                const nextInit = init as NextFetchInit | undefined

                return fetch(input, {
                    ...nextInit,
                    next: {
                        ...nextInit?.next,
                        revalidate: PUBLIC_DATA_REVALIDATE_SECONDS,
                    },
                } as NextFetchInit)
            },
        },
    })
}
