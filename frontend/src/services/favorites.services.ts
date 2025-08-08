import type { IBook } from '../types/Book';
import { BaseService } from './api';
const baseService = new BaseService();
const apiUrl = '/favorites';

const favoriteService = {

    getFavorites: (): Promise<string[]> => {
        return baseService.get<string[]>(apiUrl);
    },
    getFavoriteBooks: (): Promise<IBook[]> => {
        return baseService.get<IBook[]>(`${apiUrl}/fav-books`);
    },
    addFavorite: (bookId: string): Promise<any> => {
        return baseService.post<any>(apiUrl, { bookId });
    },
    removeFavorite: (bookId: string): Promise<any> => {
        return baseService.delete<any>(`${apiUrl}/${bookId}`);
    },
};

export default favoriteService; 