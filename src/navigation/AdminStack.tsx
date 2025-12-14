import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AdminDashboardScreen, SelectVisiblePhotosScreen, ShowScreen } from '../screens';
import { AdminStackParamList } from '../types';
import { colors } from '../styles/colors';

const Stack = createNativeStackNavigator<AdminStackParamList>();

export const AdminStack: React.FC = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                contentStyle: {
                    backgroundColor: colors.darkBg,
                },
            }}
        >
            <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
            <Stack.Screen
                name="SelectVisible"
                component={SelectVisiblePhotosScreen}
                options={{
                    presentation: 'fullScreenModal',
                }}
            />
            <Stack.Screen
                name="Show"
                component={ShowScreen}
                options={{
                    presentation: 'fullScreenModal',
                }}
            />
        </Stack.Navigator>
    );
};
