import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ManageOpenLibrary.scss";
import { useBookContext } from "../../../contexts/book.context";
import type { IBookCreate } from "../../../types/Book";
import bookService from "../../../services/book.services";

interface BookStatus {
    loading: boolean;
    added: boolean;
}

export default function ManageOpenLibraryPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    
    const [bookStatus, setBookStatus] = useState<Record<string, BookStatus>>({});

    const {
        searchOpenLibraryBooks,
        searchOpenLibraryResults = [],
        searchOpenLibraryLoading,
        searchOpenLibraryError,
    } = useBookContext();

    const navigate = useNavigate();

    const goBackToDashboard = () => {
        navigate('/dashboard');
    };

    const onSearch = () => {
        searchOpenLibraryBooks(searchQuery);
        setSuccessMessage('');
        setErrorMessage('');
    };

    const createBookForDb = (openLibraryBook: typeof searchOpenLibraryResults[0]): IBookCreate => {
        const authors = Array.isArray(openLibraryBook.author)
            ? openLibraryBook.author
            : (typeof openLibraryBook.author === 'string'
                ? [openLibraryBook.author]
                : []);

        return {
            title: openLibraryBook.title,
            author: authors,
            price: 10000,
            first_publish_year: openLibraryBook.first_publish_year,
            openLibraryId: openLibraryBook.openLibraryId,
            cover: openLibraryBook.cover,
            coverUrl: openLibraryBook.cover
                ? `https://covers.openlibrary.org/b/id/${openLibraryBook.cover}-M.jpg`
                : undefined,
            source: 'openlibrary',
            description: '',
        };
    };

    const addBookToDatabase = async (book: IBookCreate) => {
        const id = book.openLibraryId || '';
        if (!id) {
            setErrorMessage('ID sách không hợp lệ.');
            return;
        }

        const currentStatus = bookStatus[id] || { loading: false, added: false };

        if (currentStatus.added || currentStatus.loading) {
            return;
        }

        setBookStatus(prev => ({ ...prev, [id]: { ...currentStatus, loading: true } }));
        setSuccessMessage('');
        setErrorMessage('');

        try {
            await bookService.createBook(book);
            setSuccessMessage(`Đã thêm sách "${book.title}" vào thư viện.`);
            setBookStatus(prev => ({ ...prev, [id]: { ...currentStatus, loading: false, added: true } }));
        } catch (error: any) {
            console.error(error);
            const serverError = error.message || 'Không thể thêm sách vào thư viện.';
            
            if (serverError.includes('Sách trùng tên và tác giả')) {
                setErrorMessage('Sách này đã tồn tại trong thư viện.');
                setBookStatus(prev => ({ ...prev, [id]: { ...currentStatus, loading: false, added: true } }));
            } else {
                setErrorMessage(serverError);
                setBookStatus(prev => ({ ...prev, [id]: { ...currentStatus, loading: false } }));
            }
        }
    };

    return (
        <div className="open-library-search-container">
            <h2>Tìm kiếm & Thêm sách từ OpenLibrary</h2>
            
            <div className="top-actions">
                <button className="back-button" onClick={goBackToDashboard}>
                    ← Quay lại Dashboard
                </button>
            </div>

            <div className="search-input-group">
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && onSearch()}
                    placeholder="Nhập tiêu đề, tác giả, hoặc ISBN..."
                    className="search-input"
                />
                <button onClick={onSearch} disabled={searchOpenLibraryLoading} className="search-button">
                    {searchOpenLibraryLoading ? 'Đang tìm...' : 'Tìm kiếm'}
                </button>
            </div>

            {searchOpenLibraryError && <div className="message error-message">{searchOpenLibraryError}</div>}
            {successMessage && <div className="message success-message">{successMessage}</div>}
            {errorMessage && <div className="message error-message">{errorMessage}</div>}

            {Array.isArray(searchOpenLibraryResults) && searchOpenLibraryResults.length > 0 && (
                <div className="search-results">
                    <h3>Kết quả tìm kiếm ({searchOpenLibraryResults.length} cuốn):</h3>
                    <div className="book-list">
                        {searchOpenLibraryResults.map((book, index) => {
                            const bookId = book.openLibraryId || `temp-key-${index}`;
                            const status = bookStatus[bookId] || { loading: false, added: false };

                            return (
                                <div className="book-item" key={bookId}>
                                    <div className="book-cover">
                                        {book.cover ? (
                                            <img src={`https://covers.openlibrary.org/b/id/${book.cover}-M.jpg`} alt="Bìa sách" />
                                        ) : (
                                            <div className="no-cover">Không có bìa</div>
                                        )}
                                    </div>
                                    <div className="book-details">
                                        <h4>{book.title}</h4>
                                        <p><strong>Tác giả:</strong> {book.author?.join(', ') || 'Không rõ'}</p>
                                        {book.first_publish_year && (
                                            <p><strong>Năm XB:</strong> {book.first_publish_year}</p>
                                        )}
                                    </div>
                                    <div className="book-actions">
                                        <button
                                            onClick={() => addBookToDatabase(createBookForDb(book))}
                                            disabled={status.loading || status.added}
                                            className={status.added ? 'added' : ''}
                                        >
                                            {status.loading ? 'Đang thêm...' : status.added ? 'Đã thêm' : 'Thêm vào thư viện'}
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}