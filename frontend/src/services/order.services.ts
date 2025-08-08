import type { IOrderPopulated, ICreateOrderDto } from "../types/Order";

import { BaseService } from './api';
const baseService = new BaseService();

const apiUrl = '/orders';

const orderService = {
    getOrders: (): Promise<IOrderPopulated[]> => {
        return baseService.get<IOrderPopulated[]>(apiUrl);
    },
    createOrder: (orderData: ICreateOrderDto): Promise<IOrderPopulated> => {
        return baseService.post<IOrderPopulated>(apiUrl, orderData);
    },
    getOrderById: (orderId: string): Promise<IOrderPopulated> => {
        return baseService.get<IOrderPopulated>(`${apiUrl}/${orderId}`);
    },
    getOrdersByUserId: (userId: string): Promise<IOrderPopulated[]> => {
        return baseService.get<IOrderPopulated[]>(`${apiUrl}/user/${userId}`);
    },

    updateOrderStatus: (orderId: string, status: 'pending' | 'completed' | 'cancelled'): Promise<IOrderPopulated> => {
        return baseService.patch<IOrderPopulated>(`${apiUrl}/${orderId}/status`, { status });
    }
};

export default orderService;