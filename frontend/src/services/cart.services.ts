import type { ICartPopulated } from '../types/Cart';
import { BaseService } from './api';
const baseService = new BaseService();

const apiUrl = '/cart';


const cartService = {

    getCart: (): Promise<ICartPopulated> => {
        return baseService.get<ICartPopulated>(apiUrl);
    },

    addToCart: (bookId: string, quantity: number): Promise<ICartPopulated> => {
        return baseService.post<ICartPopulated>(apiUrl, { bookId, quantity });
    },

    updateQuantity: (bookId: string, quantity: number): Promise<ICartPopulated> => {
        return baseService.put<ICartPopulated>(apiUrl, { bookId, quantity });
    },

    removeFromCart: (bookId: string): Promise<ICartPopulated> => {
        return baseService.delete<ICartPopulated>(`${apiUrl}/${bookId}`);
    },
    clearCart: (): Promise<ICartPopulated> => {
        return baseService.delete<ICartPopulated>(apiUrl);
    },
    getCartByUserId: (userId: string): Promise<ICartPopulated> => {
        return baseService.get<ICartPopulated>(`${apiUrl}/admin/${userId}`);
    }
};

export default cartService; 