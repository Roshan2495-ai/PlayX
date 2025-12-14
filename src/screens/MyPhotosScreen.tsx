import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { PhotoCard, LoadingSpinner, EmptyState } from '../components';
import { getUserPhotos } from '../services/photoService';
import { Photo, MainStackParamList } from '../types';
import { colors } from '../styles/colors';
import { spacing } from '../styles/spacing';
import { typography } from '../styles/typography';

type MyPhotosScreenNavigationProp = NativeStackNavigationProp<MainStackParamList, 'MainTabs'>;

export const MyPhotosScreen: React.FC = () => {
    const navigation = useNavigation<MyPhotosScreenNavigationProp>();
    const { user } = useAuth();

    const [photos, setPhotos] = useState<Photo[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchPhotos = async () => {
        if (!user) return;

        const result = await getUserPhotos(user.uid);
        if (result.success && result.data) {
            setPhotos(result.data);
        }
        setLoading(false);
        setRefreshing(false);
    };

    useEffect(() => {
        fetchPhotos();
    }, [user]);

    const handleRefresh = () => {
        setRefreshing(true);
        fetchPhotos();
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.title}>My Photos</Text>
                {photos.length > 0 && (
                    <TouchableOpacity
                        onPress={() => navigation.navigate('SelectVisible', { isAdmin: false } as any)}
                    >
                        <Text style={styles.selectIcon}>⊞</Text>
                    </TouchableOpacity>
                )}
            </View>

            {/* Photos Grid */}
            {photos.length === 0 ? (
                <EmptyState
                    icon="📷"
                    title="No Photos Yet"
                    message="Upload your first photo from the fest!"
                    actionLabel="Upload Photo"
                    onAction={() => navigation.navigate('UploadPhoto' as any)}
                />
            ) : (
                <FlatList
                    data={photos}
                    numColumns={3}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <View style={styles.photoItem}>
                            <PhotoCard photo={item} />
                        </View>
                    )}
                    contentContainerStyle={styles.grid}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={handleRefresh}
                            tintColor={colors.primary}
                        />
                    }
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: colors.gray200,
    },
    title: {
        fontSize: typography.fontSize['2xl'],
        fontWeight: typography.fontWeight.bold,
        color: colors.gray900,
    },
    selectIcon: {
        fontSize: 28,
        color: colors.primary,
    },
    grid: {
        padding: spacing.sm,
    },
    photoItem: {
        flex: 1 / 3,
        padding: spacing.sm,
    },
});
