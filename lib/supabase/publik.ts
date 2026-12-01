import { createClient } from "@supabase/supabase-js";
import type { Ruang } from "@/types/ruang";

// Tipe database minimal untuk membantu TypeScript mengenali tabel ruang.
// Kunci publik hanya boleh membaca tabel ruang (RLS memblokir tabel lain).
type Database = {
  public: {
    Tables: {
      ruang: {
        Row: Ruang;
        Insert: Omit<Ruang, "id">;
        Update: Partial<Omit<Ruang, "id">>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

const supabaseUrl = process.env.SUPABASE_URL ?? "http://localhost";
const supabaseAnonKey = process.env.SUPABASE_PUBLISHABLE_KEY ?? "placeholder";

export const supabasePublik = createClient<Database>(supabaseUrl, supabaseAnonKey);
