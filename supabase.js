
const SUPABASE_URL = "https://qxojtjhgltuzxjpannil.supabase.co";

const SUPABASE_KEY = "sb_publishable_hNZOWJ8oYjUYS9bV-Lq5NA_b_BFj-Rz";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("Supabase connected successfully!");
