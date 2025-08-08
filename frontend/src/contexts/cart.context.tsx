// src/contexts/CartContext.tsx
import { createContext, useContext, useEffect, useState } from 'react';
import type { ICartPopulated } from '../types/Cart';
import cartService from '../services/cart.services';

interface CartContextType {
    cart: ICartPopulated | null;
    loading: boolean;
    error: string;
    refreshCart: () => void;
    addToCart: (bookId: string, quantity: number) => Promise<void>;
    updateQuantity: (bookId: string, quantity: number) => Promise<void>;
    removeFromCart: (bookId: string) => Promise<void>;
    clearCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [cart, setCart] = useState<ICartPopulated | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const refreshCart = async () => {
        setLoading(true);
        try {
            const data = await cartService.getCart();
            setCart(data);
            setError('');
        } catch (err: any) {
            setError(err.message || 'Lỗi khi tải giỏ hàng');
        } finally {
            setLoading(false);
        }
    };

    const addToCart = async (bookId: string, quantity: number) => {
        setLoading(true);
        try {
            const data = await cartService.addToCart(bookId, quantity);
            setCart(data);
            setError('');
        } catch (err: any) {
            setError(err.message || 'Lỗi khi thêm sách vào giỏ hàng.');
        } finally {
            setLoading(false);
        }
    };

    const updateQuantity = async (bookId: string, quantity: number) => {
        setLoading(true);
        try {
            const data = await cartService.updateQuantity(bookId, quantity);
            setCart(data);
            setError('');
        } catch (err: any) {
            setError(err.message || 'Lỗi khi cập nhật số lượng.');
        } finally {
            setLoading(false);
        }
    };

    const removeFromCart = async (bookId: string) => {
        setLoading(true);
        try {
            const data = await cartService.removeFromCart(bookId);
            setCart(data);
            setError('');
        } catch (err: any) {
            setError(err.message || 'Lỗi khi xóa sách.');
        } finally {
            setLoading(false);
        }
    };

    const clearCart = async () => {
        setLoading(true);
        try {
            const data = await cartService.clearCart();
            setCart(data);
            setError('');
        } catch (err: any) {
            setError(err.message || 'Lỗi khi xóa giỏ hàng.');
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        refreshCart();
    }, []);

    return (
        <CartContext.Provider value={{ cart, loading, error, refreshCart, addToCart, updateQuantity, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCartContext = () => {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCartContext must be used within CartProvider');
    return ctx;
};
