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
import { validateName, validateEmail, validatePassword, validatePhone } from '../utils/validation';

type RegisterScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Register'>;

export const RegisterScreen: React.FC = () => {
    const navigation = useNavigation<RegisterScreenNavigationProp>();
    const { register } = useAuth();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({});

    const handleRegister = async () => {
        const nameValidation = validateName(name);
        const isEmailValid = validateEmail(email);
        const passwordValidation = validatePassword(password);
        const newErrors: any = {};

        if (!nameValidation.valid) newErrors.name = nameValidation.message;
        if (!isEmailValid) newErrors.email = 'Please enter a valid email address';
        if (!passwordValidation.valid) newErrors.password = passwordValidation.message;

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setLoading(true);

        try {
            const result = await register({ name, email, password });
            if (result.success) {
                // AuthContext will handle navigation
            } else {
                Alert.alert(
                    'Registration Failed',
                    result.error || 'Unable to create account. Please try again.'
                );
            }
        } catch (error) {
            Alert.alert('Error', 'An unexpected error occurred. Please try again.');
        } finally {
            setLoading(false);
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
                    <Text style={styles.title}>Create Account</Text>
                    <Text style={styles.subtitle}>Join the fest celebration!</Text>
                </View>

                {/* Form */}
                <View style={styles.form}>
                    <Input
                        value={name}
                        onChangeText={(text) => {
                            setName(text);
                            setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Full Name"
                        icon="👤"
                        error={errors.name}
                        autoCapitalize="words"
                    />
                    <Input
                        value={email}
                        onChangeText={(text) => {
                            setEmail(text);
                            setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="Email Address"
                        icon="✉️"
                        error={errors.email}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                    <Input
                        value={password}
                        onChangeText={(text) => {
                            setPassword(text);
                            setErrors({ ...errors, password: undefined });
                        }}
                        placeholder="Password (min 6 characters)"
                        icon="🔒"
                        error={errors.password}
                        secureTextEntry
                    />
                    <Button
                        title={loading ? "Creating Account..." : "Create Account"}
                        onPress={handleRegister}
                        loading={loading}
                    />

                    <TouchableOpacity style={styles.loginLink}>
                        <Text style={styles.loginText}>
                            Already have an account?{' '}
                            <Text
                                style={styles.loginTextBold}
                                onPress={() => navigation.navigate('Login')}
                            >
                                Sign In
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
    subtitle: {
        fontSize: typography.fontSize.base,
        color: colors.gray600,
        textAlign: 'center',
    },
    form: {
        width: '100%',
    },
    loginLink: {
        marginTop: spacing.lg,
        alignItems: 'center',
    },
    loginText: {
        fontSize: typography.fontSize.base,
        color: colors.gray600,
    },
    loginTextBold: {
        color: colors.primary,
        fontWeight: typography.fontWeight.bold,
    },
});
