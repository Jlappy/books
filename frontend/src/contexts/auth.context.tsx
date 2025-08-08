// context/AuthContext.tsx
import React, {
    createContext,
    useState,
    useEffect,
    useCallback,
    useContext,
} from 'react';
import type { ReactNode } from 'react';

import { AuthService } from '../services/auth.services';
import type {
    IUser,
    ILoginCredentials,
    IRegisterCredentials,
    ILoginResponse,
    IRegisterResponse,
} from '../types/User';
import type { IOverviewStats } from '../types/Overview';

interface AuthContextType {
    currentUser: IUser | null;
    isAuthChecked: boolean;

    login: (credentials: ILoginCredentials) => Promise<ILoginResponse>;
    register: (credentials: IRegisterCredentials) => Promise<IRegisterResponse>;
    logout: () => Promise<void>;

    isAdmin: () => boolean;
    isUser: () => boolean;
    isLoggedIn: () => boolean;
    isGuest: () => boolean;

    getUsersByRole: (role: string) => Promise<IUser[]>;
    getOverviewStats: () => Promise<IOverviewStats | null>;

    loading: boolean;
    error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<IUser | null>(null);
    const [isAuthChecked, setIsAuthChecked] = useState(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const loadCurrentUser = useCallback(async () => {
        try {
            const user = await AuthService.getCurrentUser();
            setCurrentUser(user);
        } catch (err) {
            console.error('Error loading current user', err);
            setCurrentUser(null);
            localStorage.removeItem('authToken');
        } finally {
            setIsAuthChecked(true);
        }
    }, []);

    useEffect(() => {
        loadCurrentUser();
    }, [loadCurrentUser]);

    const login = async (credentials: ILoginCredentials): Promise<ILoginResponse> => {
        setLoading(true);
        setError(null);

        try {
            const response = await AuthService.login(credentials);
            setCurrentUser(response.user);
            return response;
        } catch (err: any) {
            setCurrentUser(null);
            setError(err.message || 'Đăng nhập thất bại');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const register = async (credentials: IRegisterCredentials): Promise<IRegisterResponse> => {
        setLoading(true);
        setError(null);
        try {
            const response = await AuthService.register(credentials);
            return response;
        } catch (err: any) {
            setError(err.message || 'Đăng ký thất bại');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        setLoading(true);
        setError(null);
        try {
            await AuthService.logout();
        } catch (err: any) {
            console.warn('Logout API failed', err);
            setError('Đăng xuất thất bại');
        } finally {
            setCurrentUser(null);
            localStorage.removeItem('authToken');
            setLoading(false);
        }
    };

    const isLoggedIn = () => !!currentUser;
    const isAdmin = () => currentUser?.role === 'admin';
    const isUser = () => currentUser?.role === 'user';
    const isGuest = () => !isLoggedIn();

    const getUsersByRole = async (role: string): Promise<IUser[]> => {
        setLoading(true);
        setError(null);
        try {
            return await AuthService.getUsersByRole(role);
        } catch (err: any) {
            setError(err.message || 'Lấy danh sách người dùng thất bại');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const getOverviewStats = async (): Promise<IOverviewStats | null> => {
        setLoading(true);
        setError(null);
        try {
            return await AuthService.getOverviewStats();
        } catch (err: any) {
            setError(err.message || 'Lấy thống kê thất bại');
            return null;
        } finally {
            setLoading(false);
        }
    };

    const contextValue: AuthContextType = {
        currentUser,
        isAuthChecked,
        login,
        register,
        logout,
        isAdmin,
        isUser,
        isLoggedIn,
        isGuest,
        getUsersByRole,
        getOverviewStats,
        loading,
        error,
    };

    return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within an AuthProvider');
    return context;
};
