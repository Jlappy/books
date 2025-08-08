import { Outlet } from 'react-router-dom';
import AdminSidebar from '../../pages/Admin/AdminSidebar/AdminSidebar';
import './AdminLayout.scss';
export default function AdminLayout() {
    return (
        <div className="admin-layout">
            <div className="admin-sidebar">
                <AdminSidebar />
            </div>
            <div className="admin-content">
                <Outlet />
            </div>
        </div>
    );
}
