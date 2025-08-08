// import { useState } from 'react';
import './App.scss'
import { AuthProvider } from './contexts/auth.context';
import { BookProvider } from './contexts/book.context';
import { CartProvider } from './contexts/cart.context';
import { FavoriteProvider } from './contexts/favorites.context';
import { OrderProvider } from './contexts/order.context';
import { SearchProvider } from './contexts/search.context';
import AppRouter from './routes/AppRoutes';

export default function App() {
  return (
    <AuthProvider>
      <SearchProvider>
        <BookProvider>
          <FavoriteProvider>
            <CartProvider>
              <OrderProvider>
                <AppRouter />
              </OrderProvider>
            </CartProvider>
          </FavoriteProvider>
        </BookProvider>
      </SearchProvider>
    </AuthProvider>
  );
}

