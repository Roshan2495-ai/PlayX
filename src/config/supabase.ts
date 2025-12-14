import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

// Supabase configuration
// For web builds, we need to hardcode these values since .env doesn't work reliably
const supabaseUrl = 'https://xsvhgmkczgctursdjviu.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhzdmhnbWtjemdjdHVyc2Rqdml1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ5MjkyOTMsImV4cCI6MjA4MDUwNTI5M30.yjQi2CBxSJoHygzkHB-u9sz4W9UFxWInW3okPwb9sTg';

// Create Supabase client with platform-specific configuration
// On web, disable persistence to avoid AsyncStorage/localStorage timeout issues
const isWeb = typeof window !== 'undefined';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        storage: isWeb ? undefined : AsyncStorage, // No storage on web to avoid timeouts
        autoRefreshToken: true,
        persistSession: !isWeb, // Disable persistence on web
        detectSessionInUrl: false,
    },
});

export default supabase;
