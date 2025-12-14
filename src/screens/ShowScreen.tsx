import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Image,
    Dimensions,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { subscribeToVisiblePhotos } from '../services/photoService';
import { Photo } from '../types';
import { colors } from '../styles/colors';
import { spacing, borderRadius } from '../styles/spacing';
import { typography } from '../styles/typography';

const { width, height } = Dimensions.get('window');
const COLUMN_COUNT = 3;
const ITEM_SIZE = (width - spacing.lg * (COLUMN_COUNT + 1)) / COLUMN_COUNT;

export const ShowScreen: React.FC = () => {
    const navigation = useNavigation();
    const [photos, setPhotos] = useState<Photo[]>([]);
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        // Subscribe to real-time updates
        const unsubscribe = subscribeToVisiblePhotos((updatedPhotos) => {
            setPhotos(updatedPhotos);
        });

        // Update time every second
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        return () => {
            unsubscribe();
            clearInterval(timer);
        };
    }, []);

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Animated Background Gradient */}
            <LinearGradient
                colors={['#0f0c29', '#302b63', '#24243e']}
                style={StyleSheet.absoluteFillObject}
            />

            {/* Header */}
            <View style={styles.header}>
                {/* Back Button */}
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.8}
                >
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>

                {/* Logo and Title */}
                <View style={styles.headerCenter}>
                    <Image
                        source={require('../../assets/logo.jpg')}
                        style={styles.headerLogo}
                        resizeMode="contain"
                    />
                    <View style={styles.titleContainer}>
                        <Text style={styles.mainTitle}>
                            Play<Text style={styles.titleHighlight}>X</Text> Gallery
                        </Text>
                        <Text style={styles.subtitle}>School Annual Fest 2025</Text>
                    </View>
                </View>

                {/* Live Badge */}
                <View style={styles.liveBadge}>
                    <View style={styles.livePulse} />
                    <Text style={styles.liveText}>LIVE</Text>
                </View>
            </View>

            {/* Stats Bar */}
            <View style={styles.statsBar}>
                <View style={styles.statItem}>
                    <Text style={styles.statIcon}>📸</Text>
                    <Text style={styles.statValue}>{photos.length}</Text>
                    <Text style={styles.statLabel}>Photos</Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.statItem}>
                    <Text style={styles.statIcon}>🎉</Text>
                    <Text style={styles.statValue}>Live</Text>
                    <Text style={styles.statLabel}>Updates</Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.statItem}>
                    <Text style={styles.statIcon}>⏰</Text>
                    <Text style={styles.statValue}>{formatTime(currentTime)}</Text>
                    <Text style={styles.statLabel}>Current Time</Text>
                </View>
            </View>

            {/* Photo Grid */}
            <FlatList
                data={photos}
                numColumns={COLUMN_COUNT}
                keyExtractor={(item) => item.id}
                renderItem={({ item, index }) => (
                    <TouchableOpacity
                        style={[
                            styles.photoCard,
                            {
                                marginLeft: index % COLUMN_COUNT === 0 ? spacing.lg : spacing.xs,
                                marginRight: index % COLUMN_COUNT === COLUMN_COUNT - 1 ? spacing.lg : spacing.xs,
                            }
                        ]}
                        activeOpacity={0.9}
                    >
                        <Image source={{ uri: item.photoURL }} style={styles.photoImage} />

                        {/* Gradient Overlay */}
                        <LinearGradient
                            colors={['transparent', 'rgba(0,0,0,0.8)']}
                            style={styles.photoOverlay}
                        >
                            <View style={styles.photoInfo}>
                                {item.userProfilePic ? (
                                    <Image
                                        source={{ uri: item.userProfilePic }}
                                        style={styles.userAvatar}
                                    />
                                ) : (
                                    <View style={styles.userAvatarPlaceholder}>
                                        <Text style={styles.avatarText}>
                                            {item.userName?.charAt(0).toUpperCase()}
                                        </Text>
                                    </View>
                                )}
                                <Text style={styles.userName} numberOfLines={1}>
                                    {item.userName}
                                </Text>
                            </View>
                        </LinearGradient>

                        {/* Shine Effect */}
                        <View style={styles.shineEffect} />
                    </TouchableOpacity>
                )}
                contentContainerStyle={styles.gridContent}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <View style={styles.emptyIconContainer}>
                            <Text style={styles.emptyIcon}>📷</Text>
                        </View>
                        <Text style={styles.emptyTitle}>No Photos Yet</Text>
                        <Text style={styles.emptyMessage}>
                            Photos will appear here once admin selects them for display
                        </Text>
                        <View style={styles.emptyAnimation}>
                            <View style={styles.animatedDot} />
                            <View style={[styles.animatedDot, { animationDelay: '0.2s' }]} />
                            <View style={[styles.animatedDot, { animationDelay: '0.4s' }]} />
                        </View>
                    </View>
                }
            />

            {/* Footer */}
            <View style={styles.footer}>
                <LinearGradient
                    colors={['transparent', 'rgba(15, 12, 41, 0.95)']}
                    style={styles.footerGradient}
                >
                    <View style={styles.footerContent}>
                        <View style={styles.autoRefreshBadge}>
                            <Text style={styles.refreshIcon}>🔄</Text>
                            <Text style={styles.refreshText}>Auto-Refresh Active</Text>
                        </View>
                        <Text style={styles.footerText}>
                            Powered by PlayX • Real-time Gallery
                        </Text>
                    </View>
                </LinearGradient>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f0c29',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.xxl,
        paddingBottom: spacing.lg,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    backIcon: {
        fontSize: 24,
        color: '#fff',
        fontWeight: 'bold',
    },
    headerCenter: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.md,
    },
    headerLogo: {
        width: 50,
        height: 50,
        borderRadius: 25,
        borderWidth: 2,
        borderColor: colors.primary,
    },
    titleContainer: {
        alignItems: 'flex-start',
    },
    mainTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: '#fff',
        letterSpacing: 0.5,
    },
    titleHighlight: {
        color: colors.primary,
    },
    subtitle: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.6)',
        marginTop: 2,
    },
    liveBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        backgroundColor: 'rgba(34, 197, 94, 0.2)',
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.full,
        borderWidth: 1,
        borderColor: '#22c55e',
    },
    livePulse: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#22c55e',
    },
    liveText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#22c55e',
        letterSpacing: 1,
    },
    statsBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingVertical: spacing.lg,
        marginHorizontal: spacing.lg,
        marginVertical: spacing.md,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    statIcon: {
        fontSize: 24,
        marginBottom: spacing.xs,
    },
    statValue: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 2,
    },
    statLabel: {
        fontSize: 11,
        color: 'rgba(255, 255, 255, 0.5)',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    divider: {
        width: 1,
        height: 40,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
    gridContent: {
        paddingTop: spacing.md,
        paddingBottom: 120,
    },
    photoCard: {
        width: ITEM_SIZE,
        height: ITEM_SIZE * 1.2,
        marginBottom: spacing.lg,
        borderRadius: borderRadius.xl,
        overflow: 'hidden',
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    photoImage: {
        width: '100%',
        height: '100%',
    },
    photoOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: spacing.sm,
    },
    photoInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
    },
    userAvatar: {
        width: 28,
        height: 28,
        borderRadius: 14,
        borderWidth: 2,
        borderColor: colors.primary,
    },
    userAvatarPlaceholder: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#000',
    },
    userName: {
        flex: 1,
        fontSize: 12,
        fontWeight: '600',
        color: '#fff',
    },
    shineEffect: {
        position: 'absolute',
        top: 0,
        left: -100,
        width: 50,
        height: '100%',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        transform: [{ skewX: '-20deg' }],
    },
    emptyState: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 80,
        paddingHorizontal: spacing.xl,
    },
    emptyIconContainer: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.xl,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    emptyIcon: {
        fontSize: 64,
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#fff',
        marginBottom: spacing.sm,
    },
    emptyMessage: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.6)',
        textAlign: 'center',
        lineHeight: 20,
    },
    emptyAnimation: {
        flexDirection: 'row',
        gap: spacing.sm,
        marginTop: spacing.xl,
    },
    animatedDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.primary,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    footerGradient: {
        paddingTop: spacing.xxl,
        paddingBottom: spacing.lg,
    },
    footerContent: {
        alignItems: 'center',
        gap: spacing.sm,
    },
    autoRefreshBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.full,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    refreshIcon: {
        fontSize: 16,
    },
    refreshText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#fff',
    },
    footerText: {
        fontSize: 11,
        color: 'rgba(255, 255, 255, 0.4)',
        letterSpacing: 0.5,
    },
});
