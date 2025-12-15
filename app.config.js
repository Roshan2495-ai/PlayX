require('dotenv').config();

module.exports = ({ config }) => {
    return {
        ...config,
        extra: {
            ...config.extra,
            supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL,
            supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
            eas: {
                projectId: "39552f14-1d54-4b70-b74f-373881a63b46"
            }
        }
    };
};
