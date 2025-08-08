// src/contexts/FavoriteContext.tsx
import { createContext, useContext, useEffect, useState } from 'react';
import type { IBook } from '../types/Book';
import favoriteService from '../services/favorites.services';

interface FavoriteContextType {
    favoriteBooks: IBook[];
    loading: boolean;
    error: string;
    refreshFavorites: () => void;
    addFavorite: (bookId: string) => Promise<void>;
    removeFavorite: (bookId: string) => Promise<void>;
}

const FavoriteContext = createContext<FavoriteContextType | undefined>(undefined);

export const FavoriteProvider = ({ children }: { children: React.ReactNode }) => {
    const [favoriteBooks, setFavoriteBooks] = useState<IBook[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const refreshFavorites = async () => {
        setLoading(true);
        try {
            const books = await favoriteService.getFavoriteBooks();
            setFavoriteBooks(books);
            setError('');
        } catch (err: any) {
            setError(err.message || 'Lỗi khi tải danh sách yêu thích');
        } finally {
            setLoading(false);
        }
    };

    const addFavorite = async (bookId: string) => {
        await favoriteService.addFavorite(bookId);
        await refreshFavorites();
    };

    const removeFavorite = async (bookId: string) => {
        await favoriteService.removeFavorite(bookId);
        await refreshFavorites();
    };

    useEffect(() => {
        refreshFavorites();
    }, []);

    return (
        <FavoriteContext.Provider value={{ favoriteBooks, loading, error, refreshFavorites, addFavorite, removeFavorite }}>
            {children}
        </FavoriteContext.Provider>
    );
};

export const useFavoriteContext = () => {
    const ctx = useContext(FavoriteContext);
    if (!ctx) throw new Error('useFavoriteContext must be used within FavoriteProvider');
    return ctx;
};
