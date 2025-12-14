import { supabase } from '../config/supabase';
import { Photo, ServiceResponse } from '../types';
import { uploadPhoto } from './storageService';
import { compressImage } from '../utils/imageHelpers';

/**
 * Uploads a photo and saves metadata to database
 */
export const createPhoto = async (
    userId: string,
    imageUri: string,
    userName: string,
    userProfilePic: string
): Promise<ServiceResponse<Photo>> => {
    try {
        console.log('📸 Starting photo upload...');
        console.log('User ID:', userId);
        console.log('Image URI:', imageUri);
        console.log('User Name:', userName);

        // Get auth user to use their ID for storage
        console.log('🔐 Getting authenticated user...');
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            console.error('❌ Not authenticated');
            throw new Error('Not authenticated');
        }
        console.log('✅ User authenticated:', user.id);

        // Compress and upload image
        console.log('🗜️ Compressing image...');
        const compressedUri = await compressImage(imageUri);
        console.log('✅ Image compressed:', compressedUri);

        console.log('☁️ Uploading to Supabase Storage...');
        const photoURL = await uploadPhoto(compressedUri, user.id);
        console.log('✅ Photo uploaded to:', photoURL);

        // Create photo record in database
        console.log('💾 Saving photo metadata to database...');
        const { data, error } = await supabase
            .from('photos')
            .insert({
                user_id: userId,
                photo_url: photoURL,
                user_name: userName,
                user_profile_pic: userProfilePic,
                visible: false,
            })
            .select()
            .single();

        if (error) {
            console.error('❌ Database error:', error);
            throw error;
        }

        console.log('✅ Photo metadata saved successfully!');
        console.log('Photo ID:', data.id);

        return {
            success: true,
            data: {
                id: data.id,
                userId: data.user_id,
                photoURL: data.photo_url,
                userName: data.user_name,
                userProfilePic: data.user_profile_pic,
                timestamp: new Date(data.created_at),
                visible: data.visible,
            },
        };
    } catch (error: any) {
        console.error('❌ Create photo error:', error);
        console.error('Error message:', error.message);
        console.error('Error details:', JSON.stringify(error, null, 2));
        return {
            success: false,
            error: error.message || 'Failed to upload photo',
        };
    }
};

/**
 * Fetches photos for a specific user
 */
export const getUserPhotos = async (userId: string): Promise<ServiceResponse<Photo[]>> => {
    try {
        const { data, error } = await supabase
            .from('photos')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (error) throw error;

        const photos: Photo[] = data.map((item) => ({
            id: item.id,
            userId: item.user_id,
            photoURL: item.photo_url,
            userName: item.user_name,
            userProfilePic: item.user_profile_pic,
            timestamp: new Date(item.created_at),
            visible: item.visible,
        }));

        return {
            success: true,
            data: photos,
        };
    } catch (error: any) {
        console.error('Get user photos error:', error);
        return {
            success: false,
            error: error.message || 'Failed to fetch photos',
        };
    }
};

/**
 * Fetches all photos (admin only)
 */
export const getAllPhotos = async (): Promise<ServiceResponse<Photo[]>> => {
    try {
        const { data, error } = await supabase
            .from('photos')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;

        const photos: Photo[] = data.map((item) => ({
            id: item.id,
            userId: item.user_id,
            photoURL: item.photo_url,
            userName: item.user_name,
            userProfilePic: item.user_profile_pic,
            timestamp: new Date(item.created_at),
            visible: item.visible,
        }));

        return {
            success: true,
            data: photos,
        };
    } catch (error: any) {
        console.error('Get all photos error:', error);
        return {
            success: false,
            error: error.message || 'Failed to fetch photos',
        };
    }
};

/**
 * Fetches only visible photos
 */
export const getVisiblePhotos = async (): Promise<ServiceResponse<Photo[]>> => {
    try {
        const { data, error } = await supabase
            .from('photos')
            .select('*')
            .eq('visible', true)
            .order('created_at', { ascending: false });

        if (error) throw error;

        const photos: Photo[] = data.map((item) => ({
            id: item.id,
            userId: item.user_id,
            photoURL: item.photo_url,
            userName: item.user_name,
            userProfilePic: item.user_profile_pic,
            timestamp: new Date(item.created_at),
            visible: item.visible,
        }));

        return {
            success: true,
            data: photos,
        };
    } catch (error: any) {
        console.error('Get visible photos error:', error);
        return {
            success: false,
            error: error.message || 'Failed to fetch visible photos',
        };
    }
};

/**
 * Toggles photo visibility
 */
export const updatePhotoVisibility = async (
    photoId: string,
    visible: boolean
): Promise<ServiceResponse> => {
    try {
        const { error } = await supabase
            .from('photos')
            .update({ visible })
            .eq('id', photoId);

        if (error) throw error;

        return { success: true };
    } catch (error: any) {
        console.error('Update photo visibility error:', error);
        return {
            success: false,
            error: error.message || 'Failed to update photo visibility',
        };
    }
};

/**
 * Batch update photo visibility
 */
export const batchUpdatePhotoVisibility = async (
    photoIds: string[],
    visible: boolean
): Promise<ServiceResponse> => {
    try {
        const { error } = await supabase
            .from('photos')
            .update({ visible })
            .in('id', photoIds);

        if (error) throw error;

        return { success: true };
    } catch (error: any) {
        console.error('Batch update photo visibility error:', error);
        return {
            success: false,
            error: error.message || 'Failed to update photos',
        };
    }
};

/**
 * Subscribes to visible photos in real-time
 */
export const subscribeToVisiblePhotos = (
    callback: (photos: Photo[]) => void
): (() => void) => {
    // Initial fetch
    getVisiblePhotos().then((result) => {
        if (result.success && result.data) {
            callback(result.data);
        }
    });

    // Subscribe to real-time changes
    const subscription = supabase
        .channel('visible-photos')
        .on(
            'postgres_changes',
            {
                event: '*',
                schema: 'public',
                table: 'photos',
                filter: 'visible=eq.true',
            },
            async () => {
                // Refetch all visible photos when any change occurs
                const result = await getVisiblePhotos();
                if (result.success && result.data) {
                    callback(result.data);
                }
            }
        )
        .subscribe();

    // Return unsubscribe function
    return () => {
        subscription.unsubscribe();
    };
};

/**
 * Subscribes to all photos changes (for admin)
 */
export const subscribeToAllPhotos = (
    callback: (photos: Photo[]) => void
): (() => void) => {
    // Initial fetch
    getAllPhotos().then((result) => {
        if (result.success && result.data) {
            callback(result.data);
        }
    });

    // Subscribe to real-time changes
    const subscription = supabase
        .channel('all-photos')
        .on(
            'postgres_changes',
            {
                event: '*',
                schema: 'public',
                table: 'photos',
            },
            async () => {
                // Refetch all photos when any change occurs
                const result = await getAllPhotos();
                if (result.success && result.data) {
                    callback(result.data);
                }
            }
        )
        .subscribe();

    // Return unsubscribe function
    return () => {
        subscription.unsubscribe();
    };
};
