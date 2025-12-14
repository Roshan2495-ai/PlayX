import { supabase } from '../config/supabase';
import { UploadProgress } from '../types';

/**
 * Uploads a file to Supabase Storage
 * @param uri - Local file URI
 * @param bucket - Storage bucket name
 * @param path - Storage path (e.g., 'userId/filename.jpg')
 * @param onProgress - Optional callback for upload progress
 * @returns Public URL of uploaded file
 */
export const uploadFile = async (
    uri: string,
    bucket: string,
    path: string,
    onProgress?: (progress: UploadProgress) => void
): Promise<string> => {
    try {
        console.log('📤 Starting file upload...');
        console.log('URI:', uri);
        console.log('Bucket:', bucket);
        console.log('Path:', path);

        // Fetch the file as a blob
        const response = await fetch(uri);
        const blob = await response.blob();
        const arrayBuffer = await blob.arrayBuffer();

        console.log('File size:', blob.size, 'bytes');
        console.log('File type:', blob.type);

        // Upload to Supabase Storage
        const { data, error } = await supabase.storage
            .from(bucket)
            .upload(path, arrayBuffer, {
                contentType: blob.type || 'image/jpeg',
                upsert: true, // Overwrite if exists
            });

        if (error) {
            console.error('❌ Upload error:', error);
            throw error;
        }

        console.log('✅ Upload successful:', data.path);

        // Get public URL
        const { data: urlData } = supabase.storage
            .from(bucket)
            .getPublicUrl(data.path);

        console.log('📸 Public URL:', urlData.publicUrl);

        return urlData.publicUrl;
    } catch (error) {
        console.error('❌ Upload error:', error);
        throw error;
    }
};

/**
 * Uploads photo to Supabase Storage
 */
export const uploadPhoto = async (
    uri: string,
    userId: string,
    onProgress?: (progress: UploadProgress) => void
): Promise<string> => {
    const filename = `photo_${userId}_${Date.now()}.jpg`;
    const path = `${userId}/${filename}`;
    return uploadFile(uri, 'photos', path, onProgress);
};

/**
 * Deletes a file from Supabase Storage
 */
export const deleteFile = async (
    bucket: string,
    path: string
): Promise<void> => {
    try {
        const { error } = await supabase.storage
            .from(bucket)
            .remove([path]);

        if (error) throw error;
    } catch (error) {
        console.error('Delete error:', error);
        throw error;
    }
};

/**
 * Gets public URL for a file
 */
export const getPublicUrl = (bucket: string, path: string): string => {
    const { data } = supabase.storage
        .from(bucket)
        .getPublicUrl(path);

    return data.publicUrl;
};
