import { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/auth.context';
import { useCartContext } from '../../contexts/cart.context';
import { useFavoriteContext } from '../../contexts/favorites.context';
import './Favorites.scss';
import { Pagination, Typography } from '@mui/material';
import BookCard from '../../components/specific/bookCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
export default function FavoritePage() {
    const { isAdmin, isUser, isGuest } = useAuth();
    const { favoriteBooks, removeFavorite, addFavorite, loading, error, refreshFavorites } = useFavoriteContext();
    const { addToCart } = useCartContext();

    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 12;

    const totalItems = favoriteBooks.length;
    const paginatedBooks = favoriteBooks.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    useEffect(() => {
        refreshFavorites();
    }, []);

    const handlePageChange = (_: any, value: number) => {
        setCurrentPage(value);
    };

    return (
        <div className="favorite-page">
            <Typography variant="h4" gutterBottom>❤️ Danh sách yêu thích</Typography>

            {loading && <LoadingSpinner />}

            {!loading && error && (
                <Typography color="error">⚠️ {error}</Typography>
            )}

            {!loading && paginatedBooks.length > 0 && (
                <div className="book-grid">
                    {paginatedBooks.map((book) => (
                        <BookCard
                            key={book._id}
                            book={book}
                            showActions={Boolean(isAdmin || isUser || isGuest)}
                            isFavorite={true}
                            addToFavorites={addFavorite}
                            removeFromFavorites={removeFavorite}
                            addToCart={addToCart}
                        />
                    ))}
                </div>
            )}

            {!loading && paginatedBooks.length === 0 && !error && (
                <Typography>📭 Không có sách nào trong danh sách yêu thích.</Typography>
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
