import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    FlatList,
    RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { Button, LoadingSpinner, EmptyState } from '../components';
import { getVisiblePhotos } from '../services/photoService';
import { Photo, MainStackParamList } from '../types';
import { colors } from '../styles/colors';
import { spacing, borderRadius, shadows } from '../styles/spacing';
import { typography } from '../styles/typography';

type HomeScreenNavigationProp = NativeStackNavigationProp<MainStackParamList, 'MainTabs'>;

export const HomeScreen: React.FC = () => {
    const navigation = useNavigation<HomeScreenNavigationProp>();
    const { user } = useAuth();

    const [photos, setPhotos] = useState<Photo[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchPhotos = async () => {
        const result = await getVisiblePhotos();
        if (result.success && result.data) {
            setPhotos(result.data.slice(0, 6)); // Show only recent 6 visible photos
        }
        setLoading(false);
        setRefreshing(false);
    };

    useEffect(() => {
        fetchPhotos();
    }, []);

    const handleRefresh = () => {
        setRefreshing(true);
        fetchPhotos();
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={[{ key: 'content' }]}
                renderItem={() => (
                    <>
                        {/* Header */}
                        <View style={styles.header}>
                            <Image
                                source={require('../../assets/logo.jpg')}
                                style={styles.logo}
                                resizeMode="contain"
                            />
                            <View style={styles.userInfo}>
                                {user?.profilePicURL ? (
                                    <Image source={{ uri: user.profilePicURL }} style={styles.avatar} />
                                ) : (
                                    <View style={[styles.avatar, styles.avatarPlaceholder]}>
                                        <Text style={styles.avatarText}>
                                            {user?.name?.charAt(0).toUpperCase() || 'U'}
                                        </Text>
                                    </View>
                                )}
                                <View style={styles.userDetails}>
                                    <Text style={styles.greeting}>Welcome back,</Text>
                                    <Text style={styles.userName}>{user?.name || 'User'}</Text>
                                </View>
                            </View>
                        </View>

                        {/* Upload Button */}
                        <View style={styles.uploadSection}>
                            <TouchableOpacity
                                style={styles.uploadButton}
                                onPress={() => navigation.navigate('UploadPhoto' as any)}
                                activeOpacity={0.9}
                            >
                                <View style={styles.uploadIconContainer}>
                                    <Text style={styles.uploadIcon}>📸</Text>
                                </View>
                                <Text style={styles.uploadText}>Upload Photo</Text>
                                <Text style={styles.uploadSubtext}>
                                    Share your fest moments
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {/* Recent Photos */}
                        <View style={styles.section}>
                            <View style={styles.sectionHeader}>
                                <Text style={styles.sectionTitle}>Recent Photos</Text>
                                {photos.length > 0 && (
                                    <TouchableOpacity onPress={() => navigation.navigate('MyPhotos' as any)}>
                                        <Text style={styles.seeAll}>See All →</Text>
                                    </TouchableOpacity>
                                )}
                            </View>

                            {photos.length === 0 ? (
                                <EmptyState
                                    icon="📷"
                                    title="No Photos Yet"
                                    message="Upload your first photo from the fest!"
                                    actionLabel="Upload Photo"
                                    onAction={() => navigation.navigate('UploadPhoto' as any)}
                                />
                            ) : (
                                <View style={styles.photoGrid}>
                                    {photos.map((photo) => (
                                        <TouchableOpacity key={photo.id} style={styles.photoItem}>
                                            <Image source={{ uri: photo.photoURL }} style={styles.photoImage} />
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            )}
                        </View>
                    </>
                )}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={handleRefresh}
                        tintColor={colors.primary}
                    />
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.lightBg,
    },
    header: {
        backgroundColor: colors.white,
        padding: spacing.lg,
        paddingTop: spacing.xl,
        ...shadows.sm,
    },
    logo: {
        width: 150,
        height: 80,
        alignSelf: 'center',
        marginBottom: spacing.md,
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        marginRight: spacing.md,
    },
    avatarPlaceholder: {
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: typography.fontSize.xl,
        fontWeight: typography.fontWeight.bold,
        color: colors.darkBg,
    },
    userDetails: {
        flex: 1,
    },
    greeting: {
        fontSize: typography.fontSize.sm,
        color: colors.gray600,
    },
    userName: {
        fontSize: typography.fontSize.xl,
        fontWeight: typography.fontWeight.bold,
        color: colors.gray900,
    },
    uploadSection: {
        padding: spacing.lg,
    },
    uploadButton: {
        backgroundColor: colors.primary,
        borderRadius: borderRadius.lg,
        padding: spacing.xl,
        alignItems: 'center',
        ...shadows.yellow,
    },
    uploadIconContainer: {
        marginBottom: spacing.md,
    },
    uploadIcon: {
        fontSize: 48,
    },
    uploadText: {
        fontSize: typography.fontSize.xl,
        fontWeight: typography.fontWeight.bold,
        color: colors.darkBg,
        marginBottom: spacing.xs,
    },
    uploadSubtext: {
        fontSize: typography.fontSize.sm,
        color: colors.darkBg,
        opacity: 0.8,
    },
    section: {
        padding: spacing.lg,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    sectionTitle: {
        fontSize: typography.fontSize.xl,
        fontWeight: typography.fontWeight.bold,
        color: colors.gray900,
    },
    seeAll: {
        fontSize: typography.fontSize.base,
        color: colors.primary,
        fontWeight: typography.fontWeight.semibold,
    },
    photoGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: -spacing.xs,
    },
    photoItem: {
        width: '33.33%',
        padding: spacing.xs,
    },
    photoImage: {
        width: '100%',
        aspectRatio: 1,
        borderRadius: borderRadius.md,
        backgroundColor: colors.gray200,
    },
});
