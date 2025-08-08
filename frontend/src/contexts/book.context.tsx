import { createContext, useContext, useEffect, useState } from 'react';
import type { IBook, IOpenLibraryBookDoc, IOpenLibrarySearchBackendResult } from '../types/Book';
import bookService from '../services/book.services';

interface BookContextType {
    books: IBook[];
    loading: boolean;
    error: string;
    searchOpenLibraryResults: IOpenLibraryBookDoc[];
    refreshBooks: () => void;
    getBookById: (bookId: string) => Promise<IBook | null>;
    searchBooksInDb: (query: string) => Promise<void>
    searchOpenLibraryBooks: (query: string) => Promise<void>
    searchOpenLibraryError: string
    searchOpenLibraryLoading: boolean
}

const BookContext = createContext<BookContextType | undefined>(undefined);

export const BookProvider = ({ children }: { children: React.ReactNode }) => {
    const [books, setBooks] = useState<IBook[]>([]);
    const [searchOpenLibraryResults, setSearchOpenLibraryResults] = useState<IOpenLibraryBookDoc[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [searchOpenLibraryLoading, setSearchOpenLibraryLoading] = useState(false);
    const [searchOpenLibraryError, setSearchOpenLibraryError] = useState('');

    const refreshBooks = async () => {
        setLoading(true);
        try {
            const data = await bookService.getAllBooks();
            setBooks(data);
            setError('');
        } catch (err: any) {
            setError(err.message || 'Lỗi khi tải sách');
        } finally {
            setLoading(false);
        }
    };

    const searchOpenLibraryBooks = async (query: string): Promise<void> => {
        if (!query.trim()) {
            setSearchOpenLibraryResults([]);
            return;
        }
        setSearchOpenLibraryLoading(true);
        setSearchOpenLibraryError('');
        try {
            const data: IOpenLibrarySearchBackendResult = await bookService.searchOpenLibraryBooks(query);
            console.log('🔎 Kết quả từ OpenLibrary API:', data);

            if (Array.isArray(data.docs)) {
                setSearchOpenLibraryResults(data.docs.slice(0, 40));
            } else {
                setSearchOpenLibraryResults([]);
            }

        } catch (error) {
            console.error("Lỗi khi tìm kiếm:", error);
            setSearchOpenLibraryError('Đã xảy ra lỗi khi tìm kiếm sách.');
            setSearchOpenLibraryResults([]);
        } finally {
            setSearchOpenLibraryLoading(false);
        }
    };

    const getBookById = async (bookId: string): Promise<IBook | null> => {
        const book = await bookService.getBookById(bookId);
        return book;
    };

    const searchBooksInDb = async (query: string): Promise<void> => {
        setLoading(true);
        setError('');
        try {
            const response = await bookService.searchBooksInDb(query);
            setBooks(response);
        } catch (err: any) {
            setError('Lỗi khi tìm kiếm sách.');
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        refreshBooks();
    }, []);

    return (
        <BookContext.Provider value={{ books, loading, error, refreshBooks, getBookById, searchBooksInDb, searchOpenLibraryBooks, searchOpenLibraryResults, searchOpenLibraryLoading, searchOpenLibraryError }}>
            {children}
        </BookContext.Provider>
    );
};

export const useBookContext = () => {
    const ctx = useContext(BookContext);
    if (!ctx) throw new Error('useBookContext must be used within BookProvider');
    return ctx;
};
