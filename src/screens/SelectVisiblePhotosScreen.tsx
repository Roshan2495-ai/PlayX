import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { PhotoCard, LoadingSpinner } from '../components';
import { getUserPhotos, getAllPhotos, batchUpdatePhotoVisibility } from '../services/photoService';
import { Photo, MainStackParamList } from '../types';
import { colors } from '../styles/colors';
import { spacing, borderRadius, shadows } from '../styles/spacing';
import { typography } from '../styles/typography';

type SelectVisibleRouteProp = RouteProp<MainStackParamList, 'SelectVisible'>;

export const SelectVisiblePhotosScreen: React.FC = () => {
    const route = useRoute<SelectVisibleRouteProp>();
    const navigation = useNavigation();
    const { user } = useAuth();

    const isAdmin = route.params?.isAdmin || false;

    const [photos, setPhotos] = useState<Photo[]>([]);
    const [selectedPhotos, setSelectedPhotos] = useState<Set<string>>(new Set());
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [activeTab, setActiveTab] = useState<'select' | 'show'>('select');

    useEffect(() => {
        fetchPhotos();
    }, [user, isAdmin]);

    const fetchPhotos = async () => {
        if (!user) return;

        const result = isAdmin
            ? await getAllPhotos()
            : await getUserPhotos(user.uid);

        if (result.success && result.data) {
            setPhotos(result.data);
            // Pre-select already visible photos
            const visibleIds = result.data
                .filter((p) => p.visible)
                .map((p) => p.id);
            setSelectedPhotos(new Set(visibleIds));
        }
        setLoading(false);
    };

    const togglePhotoSelection = (photoId: string) => {
        const newSelected = new Set(selectedPhotos);
        if (newSelected.has(photoId)) {
            newSelected.delete(photoId);
        } else {
            newSelected.add(photoId);
        }
        setSelectedPhotos(newSelected);
    };

    const handleShowToPeople = async () => {
        if (selectedPhotos.size === 0) {
            Alert.alert('No Photos Selected', 'Please select at least one photo to show.');
            return;
        }

        setUpdating(true);

        // Update all photos: selected ones to visible, others to not visible
        const allPhotoIds = photos.map((p) => p.id);
        const selectedArray = Array.from(selectedPhotos);
        const unselectedArray = allPhotoIds.filter((id) => !selectedPhotos.has(id));

        // Set selected to visible
        await batchUpdatePhotoVisibility(selectedArray, true);
        // Set unselected to not visible
        if (unselectedArray.length > 0) {
            await batchUpdatePhotoVisibility(unselectedArray, false);
        }

        setUpdating(false);

        Alert.alert(
            'Success',
            `${selectedPhotos.size} photo(s) are now visible on the show screen!`,
            [
                {
                    text: 'OK',
                    onPress: () => navigation.goBack(),
                },
            ]
        );
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>
                <Text style={styles.title}>Select Visible Photos</Text>
                <View style={{ width: 40 }} />
            </View>

            {/* Photo Grid */}
            <FlatList
                data={photos}
                numColumns={3}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.photoItem}>
                        <PhotoCard
                            photo={item}
                            selectable
                            selected={selectedPhotos.has(item.id)}
                            onSelect={togglePhotoSelection}
                        />
                    </View>
                )}
                contentContainerStyle={styles.grid}
            />

            {/* Bottom Bar */}
            <View style={styles.bottomBar}>
                {/* Show to People Button */}
                <TouchableOpacity
                    style={styles.showButton}
                    onPress={handleShowToPeople}
                    disabled={updating}
                >
                    <Text style={styles.showButtonText}>
                        {updating ? 'Updating...' : 'Show to People →'}
                    </Text>
                </TouchableOpacity>

                {/* Tab Bar */}
                <View style={styles.tabBar}>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'select' && styles.tabActive]}
                        onPress={() => setActiveTab('select')}
                    >
                        <Text style={[styles.tabIcon, activeTab === 'select' && styles.tabIconActive]}>
                            ☑
                        </Text>
                        <Text style={[styles.tabText, activeTab === 'select' && styles.tabTextActive]}>
                            Select
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'show' && styles.tabActive]}
                        onPress={() => {
                            setActiveTab('show');
                            navigation.navigate('Show' as any);
                        }}
                    >
                        <Text style={[styles.tabIcon, activeTab === 'show' && styles.tabIconActive]}>
                            👁
                        </Text>
                        <Text style={[styles.tabText, activeTab === 'show' && styles.tabTextActive]}>
                            Show
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.darkBg,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: spacing.lg,
        paddingTop: spacing.xl,
    },
    backIcon: {
        fontSize: 28,
        color: colors.white,
    },
    title: {
        fontSize: typography.fontSize.xl,
        fontWeight: typography.fontWeight.bold,
        color: colors.white,
    },
    grid: {
        padding: spacing.sm,
        paddingBottom: 180, // Space for bottom bar
    },
    photoItem: {
        flex: 1 / 3,
        padding: spacing.sm,
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.lg,
    },
    showButton: {
        backgroundColor: colors.primary,
        borderRadius: borderRadius.full,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.xl,
        alignItems: 'center',
        marginBottom: spacing.md,
        ...shadows.yellow,
    },
    showButtonText: {
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.bold,
        color: colors.darkBg,
    },
    tabBar: {
        flexDirection: 'row',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        borderRadius: borderRadius.full,
        padding: spacing.xs,
        backdropFilter: 'blur(10px)',
    },
    tab: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.full,
    },
    tabActive: {
        backgroundColor: 'rgba(255, 195, 0, 0.1)',
    },
    tabIcon: {
        fontSize: 24,
        color: colors.white,
        opacity: 0.6,
        marginBottom: spacing.xs,
    },
    tabIconActive: {
        color: colors.primary,
        opacity: 1,
    },
    tabText: {
        fontSize: typography.fontSize.xs,
        fontWeight: typography.fontWeight.bold,
        color: colors.white,
        opacity: 0.6,
    },
    tabTextActive: {
        color: colors.primary,
        opacity: 1,
    },
});
