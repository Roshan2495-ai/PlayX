import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
    View,
    ViewStyle,
    TextStyle,
} from 'react-native';
import { colors } from '../styles/colors';
import { spacing, borderRadius, shadows } from '../styles/spacing';
import { typography } from '../styles/typography';
import { ButtonProps } from '../types';

export const Button: React.FC<ButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    loading = false,
    disabled = false,
    icon,
}) => {
    const isPrimary = variant === 'primary';

    return (
        <TouchableOpacity
            style={[
                styles.button,
                isPrimary ? styles.primaryButton : styles.secondaryButton,
                (disabled || loading) && styles.disabledButton,
            ]}
            onPress={onPress}
            disabled={disabled || loading}
            activeOpacity={0.8}
        >
            {loading ? (
                <ActivityIndicator color={isPrimary ? colors.darkBg : colors.primary} />
            ) : (
                <View style={styles.content}>
                    {icon && <Text style={styles.icon}>{icon}</Text>}
                    <Text
                        style={[
                            styles.text,
                            isPrimary ? styles.primaryText : styles.secondaryText,
                        ]}
                    >
                        {title}
                    </Text>
                </View>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        height: 56,
        borderRadius: borderRadius.full,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: spacing.xl,
    },
    primaryButton: {
        backgroundColor: colors.primary,
        ...shadows.yellow,
    },
    secondaryButton: {
        backgroundColor: colors.white,
        borderWidth: 2,
        borderColor: colors.gray300,
    },
    disabledButton: {
        opacity: 0.5,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    text: {
        fontSize: typography.fontSize.base,
        fontWeight: typography.fontWeight.bold,
    },
    primaryText: {
        color: colors.darkBg,
    },
    secondaryText: {
        color: colors.gray700,
    },
    icon: {
        fontSize: typography.fontSize.xl,
    },
});
