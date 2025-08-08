// src/contexts/OrderContext.tsx
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import orderService from '../services/order.services';
import type { IOrderPopulated, ICreateOrderDto } from '../types/Order';

interface OrderContextType {
    orders: IOrderPopulated[];
    loading: boolean;
    error: string | null;
    fetchOrders: () => Promise<void>;
    createOrder: (data: ICreateOrderDto) => Promise<void>;
    updateOrderStatus: (orderId: string, status: 'pending' | 'completed' | 'cancelled') => Promise<void>;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider = ({ children }: { children: ReactNode }) => {
    const [orders, setOrders] = useState<IOrderPopulated[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchOrders = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await orderService.getOrders();
            setOrders(data);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch orders');
        } finally {
            setLoading(false);
        }
    }, []);

    const createOrder = async (data: ICreateOrderDto) => {
        setLoading(true);
        setError(null);
        try {
            await orderService.createOrder(data);
            await fetchOrders();
        } catch (err: any) {
            setError(err.message || 'Failed to create order');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const updateOrderStatus = async (
        orderId: string,
        status: 'pending' | 'completed' | 'cancelled'
    ) => {
        setLoading(true);
        setError(null);
        try {
            await orderService.updateOrderStatus(orderId, status);
            await fetchOrders();
        } catch (err: any) {
            setError(err.message || 'Failed to update order status');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);

    return (
        <OrderContext.Provider
            value={{ orders, loading, error, fetchOrders, createOrder, updateOrderStatus }}
        >
            {children}
        </OrderContext.Provider>
    );
};

export const useOrders = (): OrderContextType => {
    const context = useContext(OrderContext);
    if (!context) {
        throw new Error('useOrders must be used within an OrderProvider');
    }
    return context;
};
