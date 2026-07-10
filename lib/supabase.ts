import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured = 
  supabaseUrl !== "" && 
  supabaseAnonKey !== "" && 
  !supabaseUrl.includes("placeholder-project") &&
  !supabaseUrl.includes("your-project") &&
  !supabaseAnonKey.includes("placeholder-anon-key") &&
  !supabaseAnonKey.includes("your-placeholder-key");

const fallbackUrl = "https://placeholder-project.supabase.co";
const fallbackKey = "placeholder-anon-key";

export const supabase = createClient(
  isSupabaseConfigured ? supabaseUrl : fallbackUrl, 
  isSupabaseConfigured ? supabaseAnonKey : fallbackKey
);
