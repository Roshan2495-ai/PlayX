import * as ImageManipulator from 'expo-image-manipulator';

/**
 * Compresses and resizes image before upload
 * Max width: 1920px
 * Quality: 0.8
 */
export const compressImage = async (uri: string): Promise<string> => {
    try {
        const manipResult = await ImageManipulator.manipulateAsync(
            uri,
            [{ resize: { width: 1920 } }],
            { compress: 0.8, format: ImageManipulator.SaveFormat.JPEG }
        );
        return manipResult.uri;
    } catch (error) {
        console.error('Error compressing image:', error);
        return uri; // Return original if compression fails
    }
};

/**
 * Generates unique filename for uploaded images
 */
export const generateUniqueFilename = (userId: string, prefix: string = 'photo'): string => {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(7);
    return `${prefix}_${userId}_${timestamp}_${random}.jpg`;
};

/**
 * Extracts file extension from URI
 */
export const getFileExtension = (uri: string): string => {
    const match = uri.match(/\.([^.]+)$/);
    return match ? match[1] : 'jpg';
};
