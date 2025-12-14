import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Alert,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components';
import { colors } from '../styles/colors';
import { spacing, borderRadius, shadows } from '../styles/spacing';
import { typography } from '../styles/typography';

export const ProfileScreen: React.FC = () => {
    const { user, logout } = useAuth();

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: async () => {
                        await logout();
                    },
                },
            ]
        );
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            {/* Profile Header */}
            <View style={styles.header}>
                <View style={[styles.avatar, styles.avatarPlaceholder]}>
                    <Text style={styles.avatarText}>
                        {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </Text>
                </View>
                <Text style={styles.name}>{user?.name || 'User'}</Text>
                <Text style={styles.email}>{user?.email || ''}</Text>
                {user?.role === 'admin' && (
                    <View style={styles.adminBadge}>
                        <Text style={styles.adminBadgeText}>👑 Admin</Text>
                    </View>
                )}
            </View>

            {/* Info Cards */}
            <View style={styles.infoSection}>
                <View style={styles.infoCard}>
                    <Text style={styles.infoLabel}>Account Type</Text>
                    <Text style={styles.infoValue}>
                        {user?.role === 'admin' ? 'Administrator' : 'Parent'}
                    </Text>
                </View>
                <View style={styles.infoCard}>
                    <Text style={styles.infoLabel}>Member Since</Text>
                    <Text style={styles.infoValue}>
                        {user?.createdAt
                            ? new Date(user.createdAt).toLocaleDateString()
                            : 'N/A'}
                    </Text>
                </View>
            </View>

            {/* Actions */}
            <View style={styles.actions}>
                <TouchableOpacity style={styles.actionButton}>
                    <Text style={styles.actionIcon}>✏️</Text>
                    <Text style={styles.actionText}>Edit Profile</Text>
                    <Text style={styles.actionArrow}>→</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                    <Text style={styles.actionIcon}>🔔</Text>
                    <Text style={styles.actionText}>Notifications</Text>
                    <Text style={styles.actionArrow}>→</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                    <Text style={styles.actionIcon}>ℹ️</Text>
                    <Text style={styles.actionText}>About PlayX</Text>
                    <Text style={styles.actionArrow}>→</Text>
                </TouchableOpacity>
            </View>

            {/* Logout Button */}
            <View style={styles.logoutContainer}>
                <Button
                    title="Logout"
                    onPress={handleLogout}
                    variant="secondary"
                />
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.lightBg,
    },
    content: {
        padding: spacing.lg,
    },
    header: {
        alignItems: 'center',
        backgroundColor: colors.white,
        borderRadius: borderRadius.lg,
        padding: spacing.xl,
        marginBottom: spacing.lg,
        ...shadows.md,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: spacing.md,
        borderWidth: 4,
        borderColor: colors.primary,
    },
    avatarPlaceholder: {
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: typography.fontSize['3xl'],
        fontWeight: typography.fontWeight.bold,
        color: colors.darkBg,
    },
    name: {
        fontSize: typography.fontSize['2xl'],
        fontWeight: typography.fontWeight.bold,
        color: colors.gray900,
        marginBottom: spacing.xs,
    },
    email: {
        fontSize: typography.fontSize.base,
        color: colors.gray600,
    },
    adminBadge: {
        marginTop: spacing.md,
        backgroundColor: colors.primary,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.full,
    },
    adminBadgeText: {
        fontSize: typography.fontSize.sm,
        fontWeight: typography.fontWeight.bold,
        color: colors.darkBg,
    },
    infoSection: {
        flexDirection: 'row',
        gap: spacing.md,
        marginBottom: spacing.lg,
    },
    infoCard: {
        flex: 1,
        backgroundColor: colors.white,
        borderRadius: borderRadius.md,
        padding: spacing.md,
        ...shadows.sm,
    },
    infoLabel: {
        fontSize: typography.fontSize.sm,
        color: colors.gray600,
        marginBottom: spacing.xs,
    },
    infoValue: {
        fontSize: typography.fontSize.base,
        fontWeight: typography.fontWeight.semibold,
        color: colors.gray900,
    },
    actions: {
        backgroundColor: colors.white,
        borderRadius: borderRadius.lg,
        overflow: 'hidden',
        marginBottom: spacing.lg,
        ...shadows.sm,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: colors.gray100,
    },
    actionIcon: {
        fontSize: 24,
        marginRight: spacing.md,
    },
    actionText: {
        flex: 1,
        fontSize: typography.fontSize.base,
        color: colors.gray900,
        fontWeight: typography.fontWeight.medium,
    },
    actionArrow: {
        fontSize: 20,
        color: colors.gray400,
    },
    logoutContainer: {
        marginTop: spacing.lg,
    },
});
