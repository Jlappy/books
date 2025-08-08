import { useEffect, useState } from 'react';
import { Typography, Pagination } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/auth.context';
import BookCard from '../../components/specific/bookCard';

import './Home.scss';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { useBookContext } from '../../contexts/book.context';
import { useFavoriteContext } from '../../contexts/favorites.context';
import { useCartContext } from '../../contexts/cart.context';
import { useSearchParams } from 'react-router-dom';

export default function HomePage() {
    const { isAdmin, isUser, isGuest } = useAuth();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const { books, loading, error, searchBooksInDb } = useBookContext();
    const { favoriteBooks, addFavorite, removeFavorite } = useFavoriteContext();
    const { addToCart } = useCartContext();

    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 12;

    const pageQuery = searchParams.get('page');
    const q = searchParams.get('q');

    useEffect(() => {
        if (pageQuery) {
            setCurrentPage(parseInt(pageQuery));
        } else {
            setCurrentPage(1);
        }

        if (q) {
            setSearchTerm(q);
            searchBooksInDb(q);
        } else {
            setSearchTerm('');
            searchBooksInDb('');
        }
    }, [q, pageQuery]);

    const totalItems = books.length;
    const paginatedBooks = books.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    const handlePageChange = (_: any, value: number) => {
        setCurrentPage(value);
        navigate(`/?page=${value}${q ? `&q=${encodeURIComponent(q)}` : ''}`);
    };

    return (
        <div className="home-container">
            {loading && <LoadingSpinner />}

            {!loading && error && (
                <div className="error-message">
                    <Typography color="error">⚠️ {error}</Typography>
                </div>
            )}

            {!loading && paginatedBooks.length > 0 && (
                <Typography variant="h6">
                    Kết quả tìm kiếm cho: <strong>{searchTerm}</strong>
                    <div className="book-grid">
                        {paginatedBooks.map(book =>
                            book && book._id ? (
                                <BookCard
                                    key={book._id}
                                    book={book}
                                    showActions={Boolean(isAdmin || isUser || isGuest)}
                                    isFavorite={favoriteBooks.some(fav => fav._id === book._id)}
                                    addToFavorites={addFavorite}
                                    removeFromFavorites={removeFavorite}
                                    addToCart={addToCart}
                                />
                            ) : null
                        )}
                    </div>
                </Typography>

            )}

            {!loading && paginatedBooks.length === 0 && !error && (
                <div className="empty-state">
                    <Typography>📚 Hiện không có sách nào để hiển thị.</Typography>
                </div>
            )}

            {totalItems > pageSize && (
                <div className="paginator-container">
                    <Pagination
                        count={Math.ceil(totalItems / pageSize)}
                        page={currentPage}
                        onChange={handlePageChange}
                        shape="rounded"
                        color="primary"
                    />
                </div>
            )}
        </div>
    );
}
