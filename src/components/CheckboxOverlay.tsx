import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors } from '../styles/colors';

interface CheckboxOverlayProps {
    selected: boolean;
}

export const CheckboxOverlay: React.FC<CheckboxOverlayProps> = ({ selected }) => {
    return (
        <View style={styles.container}>
            <View style={[styles.checkbox, selected && styles.checkboxSelected]}>
                {selected && <Text style={styles.checkmark}>✓</Text>}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 8,
        right: 8,
        zIndex: 10,
    },
    checkbox: {
        width: 28,
        height: 28,
        borderRadius: 14,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.5)',
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxSelected: {
        backgroundColor: colors.primary,
        borderColor: colors.white,
    },
    checkmark: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.darkBg,
    },
});
