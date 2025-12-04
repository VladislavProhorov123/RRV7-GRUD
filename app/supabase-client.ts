import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://wpucafebqdlhrhasnbek.supabase.co"
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndwdWNhZmVicWRsaHJoYXNuYmVrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4MjIyOTAsImV4cCI6MjA4MDM5ODI5MH0.dNGnpcewiIdMfOtGN6pPK4RNWEIlyt5ajKp1IyaNZ7U"

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)