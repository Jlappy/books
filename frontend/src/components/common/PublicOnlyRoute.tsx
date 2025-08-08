// src/components/common/PublicOnlyRoute.tsx
import React from 'react';
import type { ReactNode } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/auth.context'
interface PublicOnlyRouteProps {
    children?: ReactNode;
}

const PublicOnlyRoute: React.FC<PublicOnlyRouteProps> = ({ children }) => {
    const { isLoggedIn, isAuthChecked } = useAuth();

    if (!isAuthChecked) {
        return <div>Đang kiểm tra xác thực...</div>;
    }

    if (isLoggedIn()) {
        return <Navigate to="/" replace />;
    }

    return children ? <>{children}</> : <Outlet />;
};

export default PublicOnlyRoute;