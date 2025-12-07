// import { createClient } from '@supabase/supabase-js';

// const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
// const supabaseAnon = import.meta.env.VITE_SUPABASE_ANON_KEY;



// export const supabase = createClient(supabaseUrl, supabaseAnon);



import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnon = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnon, {
  auth: {
    persistSession: true,     // 👈 مهم جداً عشان يحفظ الجلسة بعد الريفريش
    autoRefreshToken: true,   // 👈 يجدد الـ token لو انتهى
    detectSessionInUrl: true, // 👈 لو فيه session جاية من Supabase يحفظها
    storage: localStorage      // 👈 يخزن الجلسة في localStorage
  },
});