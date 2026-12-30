"use strict";

/*
 * MEDICAL AI - SUPABASE CONNECTION
 * This file connects the website to Supabase.
 */

(function () {
    const SUPABASE_URL = "YOUR_SUPABASE_PROJECT_URL";

    const SUPABASE_PUBLISHABLE_KEY =
        "YOUR_SUPABASE_PUBLISHABLE_KEY";

    if (!window.supabase || !window.supabase.createClient) {
        console.error("Supabase library is not loaded.");
        return;
    }

    window.medicalSupabase = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY,
        {
            auth: {
                autoRefreshToken: true,
                persistSession: true,
                detectSessionInUrl: true
            }
        }
    );

    console.log("Medical AI Supabase client initialized.");
})();
