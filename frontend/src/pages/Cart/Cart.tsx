import { useEffect } from 'react';
import { useCartContext } from '../../contexts/cart.context';
import './Cart.scss';
import { Button, Card, CardContent, CardMedia, IconButton, Typography } from '@mui/material';
import QuantityControl from '../../components/specific/QuantityControl';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link } from 'react-router-dom';

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, refreshCart, loading, clearCart } = useCartContext();

    useEffect(() => {
        refreshCart();
    }, []);

    const handleQuantityChange = (bookId: string, newQuantity: number) => {
        updateQuantity(bookId, newQuantity);
    };

    const totalPrice = cart?.items?.reduce((sum, item) => {
        return sum + item.book.price * item.quantity;
    }, 0) || 0;

    const hasItems = !!cart?.items && cart.items.length > 0;

    return (
        <div className="cart-page">
            <Typography variant="h4" gutterBottom>🛒 Giỏ hàng</Typography>

            {loading && <Typography>Đang tải giỏ hàng...</Typography>}

            {!loading && !hasItems && (
                <Typography>🛍️ Giỏ hàng của bạn đang trống.</Typography>
            )}

            {!loading && hasItems && (
                <>
                    <div className="cart-list">
                        {cart.items.map((item) => (
                            <Card key={item.book._id} className="cart-item">
                                <CardMedia
                                    component="img"
                                    image={item.book.coverUrl || `https://covers.openlibrary.org/b/id/${item.book.cover}-M.jpg`}
                                    alt={item.book.title}
                                    className="cart-item-image"
                                />
                                <CardContent className="cart-item-content">
                                    <Typography variant="h6">{item.book.title}</Typography>
                                    <Typography variant="body2">
                                        Giá: {item.book.price.toLocaleString('vi-VN', {
                                            style: 'currency',
                                            currency: 'VND',
                                        })}
                                    </Typography>
                                    <QuantityControl
                                        quantity={item.quantity}
                                        onChange={(newQty) => handleQuantityChange(item.book._id, newQty)}
                                    />
                                </CardContent>
                                <IconButton color="error" onClick={() => removeFromCart(item.book._id)}>
                                    <DeleteIcon />
                                </IconButton>
                            </Card>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <Typography variant="h6">
                            Tổng cộng: {totalPrice.toLocaleString('vi-VN', {
                                style: 'currency',
                                currency: 'VND',
                            })}
                        </Typography>

                        <div className="cart-actions">
                            <Button
                                variant="outlined"
                                color="error"
                                onClick={clearCart}
                                startIcon={<DeleteIcon />}
                            >
                                Xóa tất cả
                            </Button>

                            <Link to="/checkout">
                                <Button variant="contained" color="primary">
                                    Thanh toán
                                </Button>
                            </Link>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
