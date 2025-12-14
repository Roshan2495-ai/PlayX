import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated, Platform, Image } from 'react-native';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';

export const SplashScreen: React.FC = () => {
    const fadeAnim = new Animated.Value(0);
    const scaleAnim = new Animated.Value(0.8);

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: Platform.OS !== 'web',
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 4,
                useNativeDriver: Platform.OS !== 'web',
            }),
        ]).start();
    }, []);

    return (
        <View style={styles.container}>
            {/* Background Orbs */}
            <View style={[styles.orb, styles.orb1]} />
            <View style={[styles.orb, styles.orb2]} />
            <View style={[styles.orb, styles.orb3]} />

            {/* Logo */}
            <Animated.View
                style={[
                    styles.logoContainer,
                    {
                        opacity: fadeAnim,
                        transform: [{ scale: scaleAnim }],
                    },
                ]}
            >
                <Image
                    source={require('../../assets/splash-logo.png')}
                    style={styles.logoImage}
                    resizeMode="contain"
                />
            </Animated.View>

            {/* App Name */}
            <Animated.View style={{ opacity: fadeAnim }}>
                <Text style={styles.appName}>
                    Play<Text style={styles.appNameHighlight}>X</Text>
                </Text>
                <View style={styles.underline} />
            </Animated.View>

            {/* Tagline */}
            <Animated.Text style={[styles.tagline, { opacity: fadeAnim }]}>
                Capture & Share Your Moments
            </Animated.Text>

            {/* Loading Dots */}
            <View style={styles.loadingDots}>
                <View style={[styles.dot, styles.dot1]} />
                <View style={[styles.dot, styles.dot2]} />
                <View style={[styles.dot, styles.dot3]} />
            </View>

            {/* Footer */}
            <Text style={styles.footer}>School Annual Fest 2025</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.darkBg,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 32,
    },
    orb: {
        position: 'absolute',
        borderRadius: 9999,
        opacity: 0.1,
    },
    orb1: {
        width: 128,
        height: 128,
        backgroundColor: colors.primary,
        top: 80,
        left: 40,
    },
    orb2: {
        width: 160,
        height: 160,
        backgroundColor: colors.primary,
        bottom: 80,
        right: 40,
    },
    orb3: {
        width: 256,
        height: 256,
        backgroundColor: colors.primary,
        top: '50%',
        left: '50%',
        marginTop: -128,
        marginLeft: -128,
        opacity: 0.05,
    },
    logoContainer: {
        marginBottom: 32,
    },
    logoImage: {
        width: 200,
        height: 200,
    },
    appName: {
        fontSize: typography.fontSize['5xl'],
        fontWeight: typography.fontWeight.bold,
        color: colors.white,
        textAlign: 'center',
        marginBottom: 8,
    },
    appNameHighlight: {
        color: colors.primary,
    },
    underline: {
        width: 128,
        height: 4,
        backgroundColor: colors.primary,
        borderRadius: 2,
        alignSelf: 'center',
        opacity: 0.3,
    },
    tagline: {
        fontSize: typography.fontSize.lg,
        color: colors.gray400,
        textAlign: 'center',
        marginTop: 24,
        marginBottom: 48,
    },
    loadingDots: {
        flexDirection: 'row',
        gap: 8,
    },
    dot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: colors.primary,
    },
    dot1: {
        opacity: 1,
    },
    dot2: {
        opacity: 0.6,
    },
    dot3: {
        opacity: 0.3,
    },
    footer: {
        position: 'absolute',
        bottom: 32,
        fontSize: typography.fontSize.sm,
        color: colors.gray500,
    },
});
