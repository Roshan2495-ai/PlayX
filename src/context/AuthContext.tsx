import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { Session } from '@supabase/supabase-js';
import { supabase } from '../config/supabase';
import { User, RegisterData, ServiceResponse } from '../types';
import { registerUser, loginUser, logoutUser, getUserDataByAuthId, upsertUserProfile } from '../services/authService';

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<ServiceResponse<User>>;
    register: (data: RegisterData) => Promise<ServiceResponse<User>>;
    updateProfile: (name: string) => Promise<ServiceResponse<User>>;
    logout: () => Promise<ServiceResponse>;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [session, setSession] = useState<Session | null>(null);

    useEffect(() => {
        let mounted = true;
        let timeoutId: NodeJS.Timeout;

        // Get initial session with timeout
        const initAuth = async () => {
            try {
                // Wrap getSession in a timeout promise to prevent hanging
                const sessionPromise = supabase.auth.getSession();
                const timeoutPromise = new Promise((_, reject) => {
                    setTimeout(() => reject(new Error('Session fetch timeout')), 2000);
                });

                const { data: { session }, error } = await Promise.race([
                    sessionPromise,
                    timeoutPromise
                ]) as any;

                if (!mounted) return; // Component unmounted, don't update state

                if (error) {
                    console.error('Auth session error:', error);
                    setLoading(false);
                    return;
                }

                setSession(session);

                if (session?.user) {
                    await fetchUserData(session.user.id);
                } else {
                    setLoading(false);
                }
            } catch (error: any) {
                if (!mounted) return;
                console.error('Auth initialization error:', error.message);
                // Clear any corrupted session data
                try {
                    await supabase.auth.signOut();
                } catch (e) {
                    // Ignore signOut errors
                }
                setLoading(false);
            }
        };

        // Add timeout to prevent infinite loading (reduced to 3 seconds)
        timeoutId = setTimeout(() => {
            if (mounted) {
                console.warn('Auth initialization timeout');
                setLoading(false);
            }
        }, 3000); // 3 second timeout

        initAuth().finally(() => {
            if (timeoutId) clearTimeout(timeoutId);
        });

        // Listen to auth state changes
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(async (_event, session) => {
            if (!mounted) return;
            setSession(session);
            if (session?.user) {
                await fetchUserData(session.user.id);
            } else {
                setUser(null);
                setLoading(false);
            }
        });

        return () => {
            mounted = false;
            if (timeoutId) clearTimeout(timeoutId);
            subscription.unsubscribe();
        };
    }, []);

    const fetchUserData = async (authId: string) => {
        try {
            const result = await getUserDataByAuthId(authId);
            if (result.success && result.data) {
                setUser(result.data);
            } else {
                console.warn('User data not found:', result.error);
                setUser(null);
            }
        } catch (error) {
            console.error('Error fetching user data:', error);
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const login = async (email: string, password: string): Promise<ServiceResponse<User>> => {
        const result = await loginUser(email, password);
        if (result.success && result.data) {
            setUser(result.data);
            // Force session refresh to trigger navigation
            const { data: { session } } = await supabase.auth.getSession();
            setSession(session);
        }
        return result;
    };

    const register = async (data: RegisterData): Promise<ServiceResponse<User>> => {
        const result = await registerUser(data);
        if (result.success && result.data) {
            console.log('[AUTH] Registration successful, setting user state');
            setUser(result.data);
            // Force session refresh to trigger navigation
            const { data: { session } } = await supabase.auth.getSession();
            console.log('[AUTH] Session after registration:', !!session);
            setSession(session);
        }
        return result;
    };

    const updateProfile = async (name: string): Promise<ServiceResponse<User>> => {
        if (!session?.user) {
            return { success: false, error: 'No active session' };
        }
        const result = await upsertUserProfile(session.user.id, name);
        if (result.success && result.data) {
            setUser(result.data);
        }
        return result;
    };

    const logout = async (): Promise<ServiceResponse> => {
        const result = await logoutUser();
        if (result.success) {
            setUser(null);
        }
        return result;
    };

    const refreshUser = async () => {
        if (session?.user) {
            await fetchUserData(session.user.id);
        }
    };

    const value: AuthContextType = {
        user,
        loading,
        login,
        register,
        updateProfile,
        logout,
        refreshUser,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
