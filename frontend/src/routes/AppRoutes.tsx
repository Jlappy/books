import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

import MainLayout from '../components/layout/MainLayout';

// import PrivateRoute from '../components/common/PrivateRoute';
import PublicOnlyRoute from '../components/common/PublicOnlyRoute';
const HomePage = lazy(() => import('../pages/HomePage/HomePage'));
const BookDetail = lazy(() => import('../pages/BookDetail/BookDetail'));
const CartPage = lazy(() => import('../pages/Cart/Cart'));
const LoginPage = lazy(() => import('../pages/AuthPage/LoginPage/Login'));
const RegisterPage = lazy(() => import('../pages/AuthPage/RegisterPage/Register'));
const AccountPage = lazy(() => import('../pages/Account/Account'));
const FavoritePage = lazy(() => import('../pages/Favorites/Favorites'));

import LoadingSpinner from '../components/common/LoadingSpinner';
import PrivateRoute from '../components/common/PrivateRoute';
import NotFoundPage from '../components/common/NotFoundPage';
import AdminDashboard from '../pages/Admin/AdminDashboard/AdminDashboard';
import ManageBooksPage from '../pages/Admin/ManageBooks/ManageBooks';
import ManageOrdersPage from '../pages/Admin/ManageOrders/ManageOrders';
import ManageOpenLibrary from '../pages/Admin/ManageOpenLibrary/ManageOpenLibrary';
import ManageUsersPage from '../pages/Admin/ManageUsers/ManageUsers';
import AdminLayout from '../components/layout/AdminLayout';
const AppRouter: React.FC = () => {
    return (
        <Suspense fallback={<LoadingSpinner />}>
            <Routes>
                <Route path="/" element={<MainLayout />}>
                    <Route path="/" element={<HomePage />} />

                    <Route element={<PublicOnlyRoute />}>
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                    </Route>
                    <Route element={<PrivateRoute requiredRole='user' />}>
                        <Route path="/book/:id" element={<BookDetail />} />
                        <Route path="/cart" element={<CartPage />} />
                        <Route path='/account' element={<AccountPage />} />
                        <Route path='/favorites' element={<FavoritePage />} />
                    </Route>
                    <Route path="/dashboard" element={<AdminLayout />} >
                        <Route path="/dashboard" element={<AdminDashboard />} />
                        <Route path="/dashboard/books" element={<ManageBooksPage />} />
                        <Route path="/dashboard/orders" element={<ManageOrdersPage />} />
                        <Route path="/dashboard/users" element={<ManageUsersPage />} />
                        <Route path="/dashboard/openlibrary-search" element={<ManageOpenLibrary />} />
                    </Route>
                </Route>
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense >
    );
};

export default AppRouter;