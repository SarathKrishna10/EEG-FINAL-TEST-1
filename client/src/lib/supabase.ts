import { createClient } from '@supabase/supabase-js';

// The project `.env` uses `NEXT_PUBLIC_` for some reason, but in Vite we need `VITE_`.
// We'll read `VITE_` and fallback to `NEXT_PUBLIC_` if we manually exposed them (which we will).
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://ubtsekpbyedvxdkuvvph.supabase.co";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "sb_publishable_kSLeeK3-Zmhij_EydcHqag_R-SeRdU-";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
