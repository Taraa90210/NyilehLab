import "server-only";
import { createClient } from "@supabase/supabase-js";

// Kunci rahasia — melewati RLS, hanya boleh diimpor dari kode server
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "http://localhost";
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY ?? "placeholder";

export const supabaseServer = createClient(supabaseUrl, supabaseSecretKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});
