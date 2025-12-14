import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen, MyPhotosScreen, ProfileScreen, UploadPhotoScreen, SelectVisiblePhotosScreen, ShowScreen } from '../screens';
import { MainTabParamList, MainStackParamList } from '../types';
import { colors } from '../styles/colors';

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createNativeStackNavigator<MainStackParamList>();

const MainTabs: React.FC = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.gray400,
                tabBarStyle: {
                    backgroundColor: colors.white,
                    borderTopColor: colors.gray200,
                },
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                    tabBarLabel: 'Home',
                    tabBarIcon: ({ color }) => <span style={{ fontSize: 24 }}>🏠</span>,
                }}
            />
            <Tab.Screen
                name="MyPhotos"
                component={MyPhotosScreen}
                options={{
                    tabBarLabel: 'My Photos',
                    tabBarIcon: ({ color }) => <span style={{ fontSize: 24 }}>📷</span>,
                }}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarLabel: 'Profile',
                    tabBarIcon: ({ color }) => <span style={{ fontSize: 24 }}>👤</span>,
                }}
            />
        </Tab.Navigator>
    );
};

export const MainStack: React.FC = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: true,
                headerStyle: {
                    backgroundColor: colors.white,
                },
                headerTintColor: colors.gray900,
            }}
        >
            <Stack.Screen
                name="MainTabs"
                component={MainTabs}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="UploadPhoto"
                component={UploadPhotoScreen}
                options={{
                    title: 'Upload Photo',
                    presentation: 'modal',
                }}
            />
            <Stack.Screen
                name="SelectVisible"
                component={SelectVisiblePhotosScreen}
                options={{
                    headerShown: false,
                    presentation: 'fullScreenModal',
                }}
            />
            <Stack.Screen
                name="Show"
                component={ShowScreen}
                options={{
                    headerShown: false,
                    presentation: 'fullScreenModal',
                }}
            />
        </Stack.Navigator>
    );
};
