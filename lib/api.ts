import { mockApi } from './mockDb';
import { supabaseApi } from './supabase';

/**
 * CONFIGURATION
 * Set this to true to switch the entire application to the real database.
 * Ensure Supabase URL and Key are set in lib/supabase.ts
 */
const USE_SUPABASE = false; 

/**
 * API GATEWAY
 * The rest of the application should import 'api' from here.
 * It will automatically serve either Mock or Real data based on config.
 */
export const api = USE_SUPABASE ? supabaseApi : mockApi;
