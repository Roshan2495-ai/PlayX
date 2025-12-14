import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    Alert,
    Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components';
import { createPhoto } from '../services/photoService';
import { colors } from '../styles/colors';
import { spacing, borderRadius } from '../styles/spacing';
import { typography } from '../styles/typography';

export const UploadPhotoScreen: React.FC = () => {
    const navigation = useNavigation();
    const { user } = useAuth();

    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [uploading, setUploading] = useState(false);

    const requestPermissions = async () => {
        if (Platform.OS !== 'web') {
            const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert(
                    'Permission Required',
                    'Please grant photo library permissions to upload images.'
                );
                return false;
            }
        }
        return true;
    };

    const pickImage = async () => {
        const hasPermission = await requestPermissions();
        if (!hasPermission) return;

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });

        if (!result.canceled && result.assets[0]) {
            setSelectedImage(result.assets[0].uri);
        }
    };

    const takePhoto = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert(
                'Permission Required',
                'Please grant camera permissions to take photos.'
            );
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });

        if (!result.canceled && result.assets[0]) {
            setSelectedImage(result.assets[0].uri);
        }
    };

    const handleUpload = async () => {
        if (!selectedImage || !user) return;

        setUploading(true);
        const result = await createPhoto(
            user.uid,
            selectedImage,
            user.name,
            user.profilePicURL
        );
        setUploading(false);

        if (result.success) {
            Alert.alert('Success', 'Photo uploaded successfully!', [
                {
                    text: 'OK',
                    onPress: () => navigation.goBack(),
                },
            ]);
        } else {
            Alert.alert('Upload Failed', result.error || 'Please try again');
        }
    };

    return (
        <View style={styles.container}>
            {/* Preview */}
            {selectedImage ? (
                <View style={styles.previewContainer}>
                    <Image source={{ uri: selectedImage }} style={styles.preview} />
                    <TouchableOpacity
                        style={styles.changeButton}
                        onPress={() => setSelectedImage(null)}
                    >
                        <Text style={styles.changeButtonText}>Change Photo</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <View style={styles.placeholderContainer}>
                    <Text style={styles.placeholderIcon}>📷</Text>
                    <Text style={styles.placeholderText}>No photo selected</Text>
                </View>
            )}

            {/* Action Buttons */}
            <View style={styles.actions}>
                {!selectedImage && (
                    <>
                        <TouchableOpacity style={styles.actionButton} onPress={takePhoto}>
                            <Text style={styles.actionIcon}>📸</Text>
                            <Text style={styles.actionText}>Take Photo</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionButton} onPress={pickImage}>
                            <Text style={styles.actionIcon}>🖼️</Text>
                            <Text style={styles.actionText}>Choose from Gallery</Text>
                        </TouchableOpacity>
                    </>
                )}

                {selectedImage && (
                    <Button
                        title="Upload Photo"
                        onPress={handleUpload}
                        loading={uploading}
                    />
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        padding: spacing.lg,
    },
    previewContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    preview: {
        width: '100%',
        aspectRatio: 1,
        borderRadius: borderRadius.lg,
        marginBottom: spacing.lg,
    },
    changeButton: {
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.lg,
    },
    changeButtonText: {
        fontSize: typography.fontSize.base,
        color: colors.primary,
        fontWeight: typography.fontWeight.semibold,
    },
    placeholderContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.gray50,
        borderRadius: borderRadius.lg,
        borderWidth: 2,
        borderColor: colors.gray200,
        borderStyle: 'dashed',
    },
    placeholderIcon: {
        fontSize: 64,
        marginBottom: spacing.md,
    },
    placeholderText: {
        fontSize: typography.fontSize.lg,
        color: colors.gray600,
        fontWeight: typography.fontWeight.medium,
    },
    actions: {
        gap: spacing.md,
    },
    actionButton: {
        backgroundColor: colors.gray50,
        borderRadius: borderRadius.md,
        padding: spacing.lg,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.gray200,
    },
    actionIcon: {
        fontSize: 32,
        marginRight: spacing.md,
    },
    actionText: {
        fontSize: typography.fontSize.base,
        color: colors.gray700,
        fontWeight: typography.fontWeight.semibold,
    },
});
