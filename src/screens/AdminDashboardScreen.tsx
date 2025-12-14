import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { getAllPhotos, getVisiblePhotos } from '../services/photoService';
import { AdminStackParamList } from '../types';
import { colors } from '../styles/colors';
import { spacing, borderRadius, shadows } from '../styles/spacing';
import { typography } from '../styles/typography';

type AdminDashboardNavigationProp = NativeStackNavigationProp<AdminStackParamList, 'AdminDashboard'>;

export const AdminDashboardScreen: React.FC = () => {
    const navigation = useNavigation<AdminDashboardNavigationProp>();
    const { user, logout } = useAuth();

    const [totalPhotos, setTotalPhotos] = useState(0);
    const [visiblePhotos, setVisiblePhotos] = useState(0);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        const allPhotosResult = await getAllPhotos();
        const visiblePhotosResult = await getVisiblePhotos();

        if (allPhotosResult.success && allPhotosResult.data) {
            setTotalPhotos(allPhotosResult.data.length);
        }
        if (visiblePhotosResult.success && visiblePhotosResult.data) {
            setVisiblePhotos(visiblePhotosResult.data.length);
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.logoContainer}>
                    <View style={styles.logo}>
                        <Text style={styles.logoIcon}>👑</Text>
                    </View>
                    <View>
                        <Text style={styles.title}>
                            Play<Text style={styles.titleHighlight}>X</Text> Admin
                        </Text>
                        <Text style={styles.subtitle}>Dashboard</Text>
                    </View>
                </View>

                {/* Admin Profile */}
                <View style={styles.adminProfile}>
                    {user?.profilePicURL ? (
                        <Image source={{ uri: user.profilePicURL }} style={styles.avatar} />
                    ) : (
                        <View style={[styles.avatar, styles.avatarPlaceholder]}>
                            <Text style={styles.avatarText}>
                                {user?.name?.charAt(0).toUpperCase() || 'A'}
                            </Text>
                        </View>
                    )}
                </View>
            </View>

            {/* Stats */}
            <View style={styles.statsGrid}>
                <View style={[styles.statCard, { backgroundColor: '#1e3a8a' }]}>
                    <Text style={styles.statIcon}>📷</Text>
                    <Text style={styles.statValue}>{totalPhotos}</Text>
                    <Text style={styles.statLabel}>Total Photos</Text>
                </View>
                <View style={[styles.statCard, { backgroundColor: '#15803d' }]}>
                    <Text style={styles.statIcon}>👁️</Text>
                    <Text style={styles.statValue}>{visiblePhotos}</Text>
                    <Text style={styles.statLabel}>Visible on TV</Text>
                </View>
            </View>

            {/* Quick Actions */}
            <Text style={styles.sectionTitle}>Quick Actions</Text>

            <TouchableOpacity
                style={[styles.actionCard, styles.primaryAction]}
                onPress={() => navigation.navigate('SelectVisible', { isAdmin: true })}
            >
                <View style={styles.actionIconContainer}>
                    <Text style={styles.actionIcon}>☑️</Text>
                </View>
                <View style={styles.actionContent}>
                    <Text style={styles.actionTitle}>Select Visible Photos</Text>
                    <Text style={styles.actionDescription}>
                        Choose which photos appear on the TV screen
                    </Text>
                </View>
                <Text style={styles.actionArrow}>→</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.actionCard}
                onPress={() => navigation.navigate('Show')}
            >
                <View style={styles.actionIconContainer}>
                    <Text style={styles.actionIcon}>📺</Text>
                </View>
                <View style={styles.actionContent}>
                    <Text style={styles.actionTitle}>Show Gallery on TV</Text>
                    <Text style={styles.actionDescription}>
                        Display selected photos in full-screen mode
                    </Text>
                </View>
                <Text style={styles.actionArrow}>→</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
                <View style={styles.actionIconContainer}>
                    <Text style={styles.actionIcon}>📊</Text>
                </View>
                <View style={styles.actionContent}>
                    <Text style={styles.actionTitle}>Analytics</Text>
                    <Text style={styles.actionDescription}>
                        View upload statistics and engagement
                    </Text>
                </View>
                <Text style={styles.actionArrow}>→</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
                <View style={styles.actionIconContainer}>
                    <Text style={styles.actionIcon}>👥</Text>
                </View>
                <View style={styles.actionContent}>
                    <Text style={styles.actionTitle}>Manage Users</Text>
                    <Text style={styles.actionDescription}>
                        View and manage parent accounts
                    </Text>
                </View>
                <Text style={styles.actionArrow}>→</Text>
            </TouchableOpacity>

            {/* Logout */}
            <TouchableOpacity style={styles.logoutButton} onPress={() => logout()}>
                <Text style={styles.logoutIcon}>🚪</Text>
                <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.darkBg,
    },
    content: {
        padding: spacing.lg,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
    },
    logo: {
        width: 56,
        height: 56,
        borderRadius: borderRadius.md,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoIcon: {
        fontSize: 32,
    },
    title: {
        fontSize: typography.fontSize['2xl'],
        fontWeight: typography.fontWeight.bold,
        color: colors.white,
    },
    titleHighlight: {
        color: colors.primary,
    },
    subtitle: {
        fontSize: typography.fontSize.sm,
        color: colors.gray400,
    },
    adminProfile: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        borderWidth: 2,
        borderColor: colors.primary,
    },
    avatarPlaceholder: {
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.bold,
        color: colors.darkBg,
    },
    statsGrid: {
        flexDirection: 'row',
        gap: spacing.md,
        marginBottom: spacing.xl,
    },
    statCard: {
        flex: 1,
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        alignItems: 'center',
    },
    statIcon: {
        fontSize: 32,
        marginBottom: spacing.sm,
    },
    statValue: {
        fontSize: typography.fontSize['3xl'],
        fontWeight: typography.fontWeight.bold,
        color: colors.white,
        marginBottom: spacing.xs,
    },
    statLabel: {
        fontSize: typography.fontSize.sm,
        color: 'rgba(255, 255, 255, 0.8)',
    },
    sectionTitle: {
        fontSize: typography.fontSize.xl,
        fontWeight: typography.fontWeight.bold,
        color: colors.white,
        marginBottom: spacing.md,
    },
    actionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.darkCard,
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        marginBottom: spacing.md,
        borderWidth: 1,
        borderColor: colors.gray800,
    },
    primaryAction: {
        backgroundColor: 'rgba(255, 195, 0, 0.1)',
        borderColor: colors.primary,
    },
    actionIconContainer: {
        marginRight: spacing.md,
    },
    actionIcon: {
        fontSize: 32,
    },
    actionContent: {
        flex: 1,
    },
    actionTitle: {
        fontSize: typography.fontSize.base,
        fontWeight: typography.fontWeight.bold,
        color: colors.white,
        marginBottom: spacing.xs,
    },
    actionDescription: {
        fontSize: typography.fontSize.sm,
        color: colors.gray400,
    },
    actionArrow: {
        fontSize: 24,
        color: colors.gray600,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.darkCard,
        borderRadius: borderRadius.md,
        padding: spacing.md,
        marginTop: spacing.xl,
        borderWidth: 1,
        borderColor: colors.gray800,
    },
    logoutIcon: {
        fontSize: 20,
        marginRight: spacing.sm,
    },
    logoutText: {
        fontSize: typography.fontSize.base,
        fontWeight: typography.fontWeight.semibold,
        color: colors.gray400,
    },
});
