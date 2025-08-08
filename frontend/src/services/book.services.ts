import type { IBook, IOpenLibrarySearchBackendResult } from '../types/Book';
import { BaseService } from './api';
const baseService = new BaseService();
const apiUrl = '/books';
const bookService = {
    searchOpenLibraryBooks: async (query: string): Promise<IOpenLibrarySearchBackendResult> => {
        const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`;
        const response = await fetch(url);
        const data = await response.json();

        console.log('🔎 Raw OpenLibrary response:', data);

        return {
            docs: Array.isArray(data.docs) ? data.docs : []
        };
    },

    getAllBooks: (): Promise<IBook[]> => {
        return baseService.get<IBook[]>(apiUrl);
    },

    searchBooksInDb: (query: string): Promise<IBook[]> => {
        return baseService.get<IBook[]>(`${apiUrl}?q=${encodeURIComponent(query)}`);
    },

    getBookById: (bookId: string): Promise<IBook> => {
        return baseService.get<IBook>(`${apiUrl}/${bookId}`);
    },
    createBook: (book: Partial<IBook>): Promise<IBook> => {
        return baseService.post<IBook>(apiUrl, book);
    },

    updateBook: (bookId: string, book: Partial<IBook>): Promise<IBook> => {
        return baseService.put<IBook>(`${apiUrl}/${bookId}`, book);
    },
    deleteBook: (bookId: string): Promise<{ message: string }> => {
        return baseService.delete<{ message: string }>(`${apiUrl}/${bookId}`);
    },
};

export default bookService;