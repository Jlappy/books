import React from 'react';
import type { ReactNode } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/auth.context'

interface PrivateRouteProps {
    children?: ReactNode;
    requiredRole?: 'user' | 'admin';
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children, requiredRole }) => {
    const { isLoggedIn, isAuthChecked, isAdmin } = useAuth();

    if (!isAuthChecked) {
        return <div>Đang kiểm tra xác thực...</div>;
    }

    if (!isLoggedIn()) {
        return <Navigate to="/login" replace />;
    }

    if (requiredRole && requiredRole === 'admin' && !isAdmin()) {
        return <Navigate to="/" replace />;
    }

    return children ? <>{children}</> : <Outlet />;
};

export default PrivateRoute;