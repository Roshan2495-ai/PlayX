import React from 'react';
import { View, Image, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../styles/colors';
import { spacing, borderRadius, shadows } from '../styles/spacing';
import { typography } from '../styles/typography';
import { PhotoCardProps } from '../types';
import { CheckboxOverlay } from './CheckboxOverlay';

export const PhotoCard: React.FC<PhotoCardProps> = ({
    photo,
    onPress,
    selectable = false,
    selected = false,
    onSelect,
}) => {
    const handlePress = () => {
        if (selectable && onSelect) {
            onSelect(photo.id);
        } else if (onPress) {
            onPress();
        }
    };

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={handlePress}
            activeOpacity={0.8}
        >
            <View style={styles.imageContainer}>
                <Image source={{ uri: photo.photoURL }} style={styles.image} />
                {selectable && (
                    <CheckboxOverlay selected={selected} />
                )}
            </View>
            {!selectable && (
                <View style={styles.infoContainer}>
                    {photo.userProfilePic && (
                        <View style={styles.avatarContainer}>
                            {photo.userProfilePic ? (
                                <Image
                                    source={{ uri: photo.userProfilePic }}
                                    style={styles.avatar}
                                />
                            ) : (
                                <View style={[styles.avatar, styles.avatarPlaceholder]}>
                                    <Text style={styles.avatarText}>
                                        {photo.userName?.charAt(0).toUpperCase() || 'U'}
                                    </Text>
                                </View>
                            )}
                        </View>
                    )}
                    {photo.userName && (
                        <Text style={styles.userName} numberOfLines={1}>
                            {photo.userName}
                        </Text>
                    )}
                </View>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.md,
    },
    imageContainer: {
        position: 'relative',
        aspectRatio: 1,
        borderRadius: borderRadius.md,
        overflow: 'hidden',
        backgroundColor: colors.gray200,
        ...shadows.md,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    infoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: spacing.sm,
        paddingHorizontal: spacing.xs,
    },
    avatarContainer: {
        marginRight: spacing.sm,
    },
    avatar: {
        width: 24,
        height: 24,
        borderRadius: 12,
    },
    avatarPlaceholder: {
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: typography.fontSize.xs,
        fontWeight: typography.fontWeight.bold,
        color: colors.darkBg,
    },
    userName: {
        flex: 1,
        fontSize: typography.fontSize.sm,
        color: colors.gray700,
        fontWeight: typography.fontWeight.medium,
    },
});
