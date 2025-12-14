import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    TouchableOpacity,
    Alert,
    Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { Button, Input } from '../components';
import { colors } from '../styles/colors';
import { spacing, borderRadius } from '../styles/spacing';
import { typography } from '../styles/typography';
import { AuthStackParamList } from '../types';

type LoginScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC = () => {
    const navigation = useNavigation<LoginScreenNavigationProp>();
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        setLoading(true);
        const result = await login(email, password);
        setLoading(false);

        if (!result.success) {
            Alert.alert('Login Failed', result.error || 'Please check your credentials');
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
            >
                {/* Header */}
                <View style={styles.header}>
                    <Image
                        source={require('../../assets/logo.jpg')}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                    <Text style={styles.title}>Welcome Back</Text>
                    <Text style={styles.subtitle}>Sign in to continue</Text>
                </View>

                {/* Form */}
                <View style={styles.form}>
                    <Input
                        value={email}
                        onChangeText={setEmail}
                        placeholder="Email Address"
                        icon="✉️"
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                    <Input
                        value={password}
                        onChangeText={setPassword}
                        placeholder="Password"
                        icon="🔒"
                        secureTextEntry
                    />
                    <Button
                        title="Sign In"
                        onPress={handleLogin}
                        loading={loading}
                    />

                    <TouchableOpacity style={styles.registerLink}>
                        <Text style={styles.registerText}>
                            Don't have an account?{' '}
                            <Text
                                style={styles.registerTextBold}
                                onPress={() => navigation.navigate('Register')}
                            >
                                Register
                            </Text>
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },
    scrollContent: {
        flexGrow: 1,
        padding: spacing.xl,
        justifyContent: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: spacing.xxl,
    },
    logo: {
        width: 180,
        height: 100,
        marginBottom: spacing.lg,
    },
    title: {
        fontSize: typography.fontSize['3xl'],
        fontWeight: typography.fontWeight.bold,
        color: colors.gray900,
        marginBottom: spacing.sm,
    },
    titleHighlight: {
        color: colors.primary,
    },
    subtitle: {
        fontSize: typography.fontSize.base,
        color: colors.gray600,
        textAlign: 'center',
    },
    form: {
        width: '100%',
    },
    registerLink: {
        marginTop: spacing.lg,
        alignItems: 'center',
    },
    registerText: {
        fontSize: typography.fontSize.base,
        color: colors.gray600,
    },
    registerTextBold: {
        color: colors.primary,
        fontWeight: typography.fontWeight.bold,
    },
});
