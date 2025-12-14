import { supabase } from '../config/supabase';
import { User, RegisterData, ServiceResponse } from '../types';

/**
 * ⚠️ OTP FUNCTIONS (NOT USED IN CURRENT IMPLEMENTATION)
 * These functions are for SMS OTP authentication (requires Twilio setup)
 * Currently, the app uses PASSWORD-BASED authentication instead
 * To enable OTP: Set up Twilio in Supabase and update UI to use these functions
 */

/**
 * Sends OTP to phone number
 * ⚠️ NOT CURRENTLY USED - App uses password auth instead
 */
export const sendPhoneOtp = async (phone: string): Promise<ServiceResponse> => {
    try {
        const { error } = await supabase.auth.signInWithOtp({
            phone,
        });

        if (error) throw error;

        return { success: true };
    } catch (error: any) {
        console.error('Send OTP error:', error);
        return {
            success: false,
            error: error.message || 'Failed to send OTP',
        };
    }
};

/**
 * Verifies OTP and logs user in
 * ⚠️ NOT CURRENTLY USED - App uses password auth instead
 */
export const verifyPhoneOtp = async (phone: string, token: string): Promise<ServiceResponse<User>> => {
    try {
        const { data: authData, error: authError } = await supabase.auth.verifyOtp({
            phone,
            token,
            type: 'sms',
        });

        if (authError) throw authError;
        if (!authData.user) throw new Error('Verification failed');

        // Check if user profile exists
        const { data: userData, error: userError } = await supabase
            .from('users')
            .select('*')
            .eq('auth_id', authData.user.id)
            .single();

        if (userError && userError.code !== 'PGRST116') { // PGRST116 is "Row not found"
            throw userError;
        }

        if (userData) {
            // User exists
            return {
                success: true,
                data: {
                    uid: userData.id,
                    name: userData.name,
                    email: userData.email || '',
                    profilePicURL: userData.profile_pic_url,
                    role: userData.role,
                    createdAt: new Date(userData.created_at),
                },
            };
        } else {
            // New user (no profile yet)
            return {
                success: true,
                data: {
                    uid: authData.user.id, // Use auth ID temporarily
                    name: '',
                    email: '',
                    profilePicURL: '',
                    role: 'user',
                    createdAt: new Date(),
                },
                // We could add a flag here like isNewUser: true
            };
        }
    } catch (error: any) {
        console.error('Verify OTP error:', error);
        return {
            success: false,
            error: error.message || 'Failed to verify OTP',
        };
    }
};

/**
 * Create or Update User Profile (used after Phone Auth)
 */
export const upsertUserProfile = async (
    authId: string,
    name: string
): Promise<ServiceResponse<User>> => {
    try {
        const { data: userData, error } = await supabase
            .from('users')
            .upsert({
                auth_id: authId,
                name: name,
                profile_pic_url: '',
                role: 'user',
            })
            .select()
            .single();

        if (error) throw error;

        return {
            success: true,
            data: {
                uid: userData.id,
                name: userData.name,
                email: userData.email || '',
                profilePicURL: userData.profile_pic_url,
                role: userData.role,
                createdAt: new Date(userData.created_at),
            },
        };
    } catch (error: any) {
        console.error('Profile upsert error:', error);
        return {
            success: false,
            error: error.message,
        };
    }
};

// ... keep existing functions but fix lint errors ...

// ============================================
// PASSWORD-BASED AUTHENTICATION (CURRENTLY ACTIVE)
// ============================================
// These functions use phone + password (NO OTP/SMS)
// Phone is converted to pseudo-email format for Supabase
// ============================================

export const registerUser = async (data: RegisterData): Promise<ServiceResponse<User>> => {
    // Support both email and phone registration
    const emailOrPhone = data.email || data.phone;
    const password = data.password;

    if (!emailOrPhone || !password) {
        return { success: false, error: 'Email/Phone and password required' };
    }

    try {

        // Determine if it's an email or phone
        const isPhone = emailOrPhone.startsWith('+');

        if (isPhone) {
            // For phone: Use email format as Supabase requires email for password auth
            // We'll use phone number as a pseudo-email
            const pseudoEmail = emailOrPhone.replace(/[^0-9]/g, '') + '@playx.app';

            const { data: authData, error: authError } = await supabase.auth.signUp({
                email: pseudoEmail,
                password: password,
                options: {
                    data: {
                        name: data.name,
                        phone: emailOrPhone,
                    },
                }
            });

            if (authError) throw authError;
            if (!authData.user) throw new Error('User creation failed');

            // Create user profile
            const { data: userData, error: userError } = await supabase
                .from('users')
                .insert({
                    auth_id: authData.user.id,
                    name: data.name,
                    email: pseudoEmail,
                    phone: emailOrPhone,
                    profile_pic_url: '',
                    role: 'user',
                })
                .select()
                .single();

            if (userError) {
                // Handle duplicate user gracefully
                if (userError.code === '23505') {
                    console.error('User profile already exists');
                    throw new Error('An account with this phone number already exists');
                }
                throw userError;
            }

            return {
                success: true,
                data: {
                    uid: userData.id,
                    name: userData.name,
                    email: userData.email,
                    profilePicURL: userData.profile_pic_url,
                    role: userData.role,
                    createdAt: new Date(userData.created_at),
                },
            };
        } else {
            // Email-based registration
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email: emailOrPhone,
                password: password,
                options: {
                    data: {
                        name: data.name,
                    },
                    emailRedirectTo: undefined,
                }
            });

            if (authError) throw authError;
            if (!authData.user) throw new Error('User creation failed');

            // Create user profile in database
            const { data: userData, error: userError } = await supabase
                .from('users')
                .insert({
                    auth_id: authData.user.id,
                    name: data.name,
                    email: emailOrPhone,
                    profile_pic_url: '',
                    role: 'user',
                })
                .select()
                .single();

            if (userError) {
                // Handle duplicate user gracefully
                if (userError.code === '23505') { // Duplicate key error
                    console.error('User profile already exists');
                    throw new Error('An account with this email already exists');
                }
                throw userError;
            }

            return {
                success: true,
                data: {
                    uid: userData.id,
                    name: userData.name,
                    email: userData.email,
                    profilePicURL: userData.profile_pic_url,
                    role: userData.role,
                    createdAt: new Date(userData.created_at),
                },
            };
        }
    } catch (error: any) {
        console.error('Registration error:', error.message);
        return {
            success: false,
            error: error.message || 'Failed to register user',
        };
    }
};

export const loginUser = async (emailOrPhone: string, password: string): Promise<ServiceResponse<User>> => {
    try {

        // Determine if it's a phone or email
        const isPhone = emailOrPhone.startsWith('+');
        let loginEmail = emailOrPhone;

        if (isPhone) {
            // Convert phone to pseudo-email format
            loginEmail = emailOrPhone.replace(/[^0-9]/g, '') + '@playx.app';
        }

        const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
            email: loginEmail,
            password,
        });

        if (authError) throw authError;
        if (!authData.user) throw new Error('Login failed');

        const { data: userData, error: userError } = await supabase
            .from('users')
            .select('*')
            .eq('auth_id', authData.user.id)
            .single();

        if (userError) throw userError;

        return {
            success: true,
            data: {
                uid: userData.id,
                name: userData.name,
                email: userData.email,
                profilePicURL: userData.profile_pic_url,
                role: userData.role,
                createdAt: new Date(userData.created_at),
            },
        };
    } catch (error: any) {
        console.error('Login error:', error.message);
        return { success: false, error: error.message };
    }
};

export const logoutUser = async (): Promise<ServiceResponse> => {
    try {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
};

export const getUserData = async (userId: string): Promise<ServiceResponse<User>> => {
    // ... existing ... 
    try {
        const { data, error } = await supabase.from('users').select('*').eq('id', userId).single();
        if (error) throw error;
        return {
            success: true,
            data: {
                uid: data.id,
                name: data.name,
                email: data.email,
                profilePicURL: data.profile_pic_url,
                role: data.role,
                createdAt: new Date(data.created_at),
            },
        };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
};

export const getUserDataByAuthId = async (authId: string): Promise<ServiceResponse<User>> => {
    try {
        const { data, error } = await supabase.from('users').select('*').eq('auth_id', authId).single();
        if (error) throw error;
        return {
            success: true,
            data: {
                uid: data.id,
                name: data.name,
                email: data.email,
                profilePicURL: data.profile_pic_url,
                role: data.role,
                createdAt: new Date(data.created_at),
            },
        };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
};
