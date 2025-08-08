import { Button, Card, CardContent, CardMedia, Typography, IconButton, CircularProgress } from "@mui/material";
import ShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useBookContext } from "../../contexts/book.context";
import type { IBook } from "../../types/Book";
import { useAuth } from "../../contexts/auth.context";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useFavoriteContext } from "../../contexts/favorites.context";
import { useCartContext } from "../../contexts/cart.context";
import './BookDetail.scss';

export default function BookDetail() {
    const { id } = useParams<{ id: string }>();
    const { isUser } = useAuth();
    const { getBookById } = useBookContext();
    const { favoriteBooks, addFavorite, removeFavorite } = useFavoriteContext();
    const { addToCart } = useCartContext();

    const [book, setBook] = useState<IBook | null>(null);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        const fetchBook = async () => {
            setLoading(true);
            try {
                if (id) {
                    const result = await getBookById(id);
                    setBook(result);
                }
            } catch (err: any) {
                setErrorMessage(err.message || 'Không thể tải chi tiết sách');
            } finally {
                setLoading(false);
            }
        };

        fetchBook();
    }, [id]);

    const isFavorite = book ? favoriteBooks.some(f => f._id === book._id) : false;

    const handleToggleFavorite = () => {
        if (!book) return;
        if (isFavorite) {
            removeFavorite(book._id);
        } else {
            addFavorite(book._id);
        }
    };

    const handleAddToCart = () => {
        if (book) {
            addToCart(book._id, 1);
        }
    };

    if (loading) {
        return (
            <div className="book-detail-loading">
                <CircularProgress />
                <Typography>Đang tải chi tiết sách...</Typography>
            </div>
        );
    }

    if (errorMessage) {
        return (
            <div className="book-detail-error">
                <Typography color="error">⚠️ {errorMessage}</Typography>
            </div>
        );
    }

    if (!book) {
        return null;
    }

    return (
        <div className="book-detail-container">
            <Card className="book-detail-card">
                <div className="book-detail-header">
                    <CardMedia
                        component="img"
                        height="300"
                        image={book.coverUrl || `https://covers.openlibrary.org/b/id/${book.cover}-L.jpg`}
                        alt={book.title}
                        className="book-detail-image"
                    />

                    <div className="book-detail-info">
                        <Typography variant="h5">{book.title}</Typography>
                        <Typography variant="subtitle1">
                            <strong>Tác giả:</strong> {Array.isArray(book.author) ? book.author.join(', ') : book.author}
                        </Typography>
                        <Typography><strong>Năm xuất bản:</strong> {book.first_publish_year || 'N/A'}</Typography>
                        <Typography><strong>Giá:</strong> {book.price.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' })}</Typography>
                        <Typography><strong>Nhà xuất bản:</strong> {book.first_publish_year}</Typography>

                        {isUser() && (
                            <div className="book-detail-actions">
                                <Button variant="contained" color="primary" startIcon={<ShoppingCartIcon />} onClick={handleAddToCart}>
                                    Thêm vào giỏ
                                </Button>
                                <IconButton onClick={handleToggleFavorite} aria-label="toggle favorite">
                                    {isFavorite ? (
                                        <FavoriteIcon sx={{ color: 'crimson' }} />
                                    ) : (
                                        <FavoriteBorderIcon sx={{ color: 'crimson' }} />
                                    )}
                                </IconButton>
                            </div>
                        )}
                    </div>
                </div>

                <CardContent className="book-detail-description">
                    <Typography variant="h6">Mô tả:</Typography>
                    <Typography>{book.description || 'Không có mô tả.'}</Typography>
                </CardContent>
            </Card>
        </div>
    );
}
