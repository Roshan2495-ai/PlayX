import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { SplashScreen } from '../screens';
import { AuthStack } from './AuthStack';
import { MainStack } from './MainStack';
import { AdminStack } from './AdminStack';
import { RootStackParamList } from '../types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
    const { user, loading } = useAuth();
    const [showSplash, setShowSplash] = useState(true);

    useEffect(() => {
        // Show splash screen for 2 seconds
        const timer = setTimeout(() => {
            setShowSplash(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    if (showSplash || loading) {
        return <SplashScreen />;
    }

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {!user ? (
                    // Not authenticated - show auth screens
                    <Stack.Screen name="Auth" component={AuthStack} />
                ) : user.role === 'admin' ? (
                    // Admin user - show admin screens
                    <Stack.Screen name="Admin" component={AdminStack} />
                ) : (
                    // Regular user - show main app
                    <Stack.Screen name="Main" component={MainStack} />
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
};
