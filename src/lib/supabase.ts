import { createClient } from '@supabase/supabase-js';

const supabaseProjectUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseProjectUrl) {
  throw new Error('VITE_SUPABASE_URL is not configured');
}

if (!supabaseAnonKey) {
  throw new Error('VITE_SUPABASE_ANON_KEY is not configured');
}

const isBrowser = typeof window !== 'undefined';
const supabaseProxyPath = import.meta.env.VITE_SUPABASE_PROXY_PATH || '/supabase';

const getSupabaseUrl = () => {
  if (!isBrowser) {
    return supabaseProjectUrl;
  }

  return new URL(supabaseProxyPath, window.location.origin).toString();
};

export const supabase = createClient(getSupabaseUrl(), supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    detectSessionInUrl: true,
    persistSession: true,
    storageKey: 'njlbr-auth-token',
  },
  global: {
    headers: {
      apikey: supabaseAnonKey,
    },
  },
});
