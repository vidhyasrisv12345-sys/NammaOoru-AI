"use strict";

/**
 * MEDICAL AI
 * Supabase Client Configuration
 */

(function () {
    const CONFIG = Object.freeze({
        url: "https://fhedluwdnwqmmcehtlpy.supabase.co",
        publishableKey: "sb_publishable_wpkJQ-hPCZjK3Z-6L1x5Vg_gP8iq9Wp"
    });

    if (!window.supabase ||
        typeof window.supabase.createClient !== "function") {
        console.error("Medical AI: Supabase library is not loaded.");
        return;
    }

    if (window.medicalSupabase) {
        console.warn("Medical AI: Supabase is already initialized.");
        return;
    }

    window.medicalSupabase = window.supabase.createClient(
        CONFIG.url,
        CONFIG.publishableKey,
        {
            auth: {
                autoRefreshToken: true,
                persistSession: true,
                detectSessionInUrl: true
            }
        }
    );

    console.log("Medical AI: Supabase client initialized.");
})();
