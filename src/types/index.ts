// User Types
export interface User {
    uid: string;
    name: string;
    email: string;
    profilePicURL?: string;
    role: 'user' | 'admin';
    createdAt: Date;
}

// Photo Types
export interface Photo {
    id: string;
    userId: string;
    photoURL: string;
    timestamp: Date;
    visible: boolean;
    userName?: string;
    userProfilePic?: string;
}

// Auth Types
export interface AuthCredentials {
    email?: string;
    password?: string;
    phone?: string;
}

export interface RegisterData {
    name: string;
    email?: string;
    password?: string;
    phone?: string;
}

// Navigation Types
export type RootStackParamList = {
    Auth: undefined;
    Splash: undefined;
    Login: undefined;
    Register: undefined;
    Main: undefined;
    Admin: undefined;
};

export type AuthStackParamList = {
    Login: undefined;
    Register: undefined;
};

export type MainTabParamList = {
    Home: undefined;
    MyPhotos: undefined;
    Profile: undefined;
};

export type MainStackParamList = {
    MainTabs: undefined;
    UploadPhoto: undefined;
    SelectVisible: { isAdmin?: boolean };
    Show: undefined;
};

export type AdminStackParamList = {
    AdminDashboard: undefined;
    SelectVisible: { isAdmin: boolean };
    Show: undefined;
};

// Component Props
export interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary';
    loading?: boolean;
    disabled?: boolean;
    icon?: string;
}

export interface InputProps {
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    secureTextEntry?: boolean;
    icon?: string;
    error?: string;
    autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
    keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
    maxLength?: number;
}

export interface PhotoCardProps {
    photo: Photo;
    onPress?: () => void;
    selectable?: boolean;
    selected?: boolean;
    onSelect?: (photoId: string) => void;
}

// Service Response Types
export interface ServiceResponse<T = void> {
    success: boolean;
    data?: T;
    error?: string;
    emailConfirmationRequired?: boolean;
}

export interface UploadProgress {
    bytesTransferred: number;
    totalBytes: number;
    progress: number;
}
