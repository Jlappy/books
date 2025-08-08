import type { IBook } from "../../types/Book";
import { Link } from 'react-router-dom';
import './bookCard.scss';
import { Button, IconButton } from "@mui/material";
import ShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

interface BookCardProps {
    book: IBook;
    showActions: boolean;
    isFavorite?: boolean;
    addToCart: (bookId: string, quantity: number) => Promise<void>;
    addToFavorites: (bookId: string) => Promise<void>;
    removeFromFavorites: (bookId: string) => Promise<void>;
}
const getCoverImage = (book: IBook): string => {
    if (book.coverUrl) return book.coverUrl;
    if (book.cover) return `http://covers.openlibrary.org/b/id/${book.cover}-L.jpg`;
    return '';
};

export default function BookCard(

    {
        book,
        showActions = false,
        isFavorite = false,
        addToCart,
        addToFavorites,
        removeFromFavorites
    }
        : BookCardProps) {
    const handleToggleFavorite = () => {
        if (isFavorite) {
            removeFromFavorites(book._id);
        } else {
            addToFavorites(book._id);
        }
    };
    return (
        <div className="book-card">
            <Link to={`/book/${book._id}`} className="book-link-area">
                <div className="book-cover-container">
                    {getCoverImage(book) ? (
                        <img src={getCoverImage(book)} alt={book.title} className="book-cover" />
                    ) : (
                        <div className="no-cover">
                            <span>Không có bìa</span>
                            <span className="material-icons">menu_book</span>
                        </div>
                    )}
                </div>

                <div className="book-content">
                    <p className="book-title-link">{book.title}</p>
                    <p className="book-author">
                        <strong>Tác giả:</strong>{" "}
                        {Array.isArray(book.author)
                            ? book.author.join(", ")
                            : book.author || "Đang cập nhật"}
                    </p>
                    {book.first_publish_year && (
                        <p className="book-year">
                            <strong>Năm xuất bản:</strong> {book.first_publish_year}
                        </p>
                    )}
                    <p className="book-price">
                        <strong>Giá:</strong>{" "}
                        {book.price.toLocaleString("vi-VN", {
                            style: "currency",
                            currency: "VND",
                        })}
                    </p>
                    {book.description && (
                        <p className="book-description">
                            {book.description.length > 100
                                ? `${book.description.slice(0, 100)}...`
                                : book.description}
                        </p>
                    )}
                </div>
            </Link>

            {showActions && (
                <div className="book-actions">
                    <Button
                        variant="contained"
                        color="primary"
                        startIcon={<ShoppingCartIcon />}
                        onClick={() => addToCart(book._id, 1)}
                    >
                        Thêm vào giỏ
                    </Button>

                    <IconButton
                        onClick={handleToggleFavorite}
                        title={isFavorite ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}
                        aria-label="Toggle favorite"
                    >
                        {isFavorite ? (
                            <FavoriteIcon sx={{ color: 'crimson' }} />
                        ) : (
                            <FavoriteBorderIcon sx={{ color: 'crimson' }} />
                        )}
                    </IconButton>
                </div>
            )}
        </div>
    );
}
