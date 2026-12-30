"use strict";

/**
 * MEDICAL AI
 * Supabase Client Configuration
 */

(function () {
    const CONFIG = Object.freeze({
        url: "https://fhedluwdnwqmmcehtlpy.supabase.co",
        publishableKey: "PASTE_YOUR_SUPABASE_PUBLISHABLE_KEY_HERE"
    });

    // Validate configuration
    if (!CONFIG.url || !CONFIG.publishableKey ||
        CONFIG.publishableKey.includes("PASTE_YOUR")) {
        console.error("Medical AI: Supabase configuration is incomplete.");
        return;
    }

    // Verify Supabase library
    if (!window.supabase ||
        typeof window.supabase.createClient !== "function") {
        console.error("Medical AI: Supabase library is not loaded.");
        return;
    }

    // Prevent duplicate initialization
    if (window.medicalSupabase) {
        console.warn("Medical AI: Supabase is already initialized.");
        return;
    }

    // Initialize Supabase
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
