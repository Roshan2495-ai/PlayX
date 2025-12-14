import React, { useState } from 'react';
import {
    View,
    TextInput,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import { colors } from '../styles/colors';
import { spacing, borderRadius } from '../styles/spacing';
import { typography } from '../styles/typography';
import { InputProps } from '../types';

export const Input: React.FC<InputProps> = ({
    value,
    onChangeText,
    placeholder,
    secureTextEntry = false,
    icon,
    error,
    autoCapitalize = 'none',
    keyboardType = 'default',
    maxLength,
}) => {
    const [isSecure, setIsSecure] = useState(secureTextEntry);

    return (
        <View style={styles.container}>
            <View style={[styles.inputContainer, error && styles.inputError]}>
                {icon && <Text style={styles.icon}>{icon}</Text>}
                <TextInput
                    style={styles.input}
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor={colors.gray400}
                    secureTextEntry={isSecure}
                    autoCapitalize={autoCapitalize}
                    keyboardType={keyboardType}
                    maxLength={maxLength}
                />
                {secureTextEntry && (
                    <TouchableOpacity
                        onPress={() => setIsSecure(!isSecure)}
                        style={styles.eyeIcon}
                    >
                        <Text style={styles.eyeIconText}>{isSecure ? '👁️' : '👁️‍🗨️'}</Text>
                    </TouchableOpacity>
                )}
            </View>
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.md,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 56,
        backgroundColor: colors.gray50,
        borderWidth: 1,
        borderColor: colors.gray300,
        borderRadius: borderRadius.md,
        paddingHorizontal: spacing.md,
    },
    inputError: {
        borderColor: colors.error,
    },
    icon: {
        fontSize: typography.fontSize.xl,
        marginRight: spacing.sm,
        color: colors.gray400,
    },
    input: {
        flex: 1,
        fontSize: typography.fontSize.base,
        color: colors.gray900,
    },
    eyeIcon: {
        padding: spacing.sm,
    },
    eyeIconText: {
        fontSize: typography.fontSize.lg,
    },
    errorText: {
        marginTop: spacing.xs,
        marginLeft: spacing.md,
        fontSize: typography.fontSize.sm,
        color: colors.error,
    },
});
