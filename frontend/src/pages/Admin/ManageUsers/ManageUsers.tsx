import { useEffect, useState } from "react";
import type { IUser } from "../../../types/User";
import { AuthService } from "../../../services/auth.services";
import "./ManageUsers.scss";
export default function ManageUsersPage() {
    const [users, setUsers] = useState<IUser[]>([]);
    const [admins, setAdmins] = useState<IUser[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchAllUsers = async () => {
            setLoading(true);
            setError(null);
            try {
                const [userList, adminList] = await Promise.all([
                    AuthService.getUsersByRole('user'),
                    AuthService.getUsersByRole('admin'),
                ]);
                setUsers(userList);
                setAdmins(adminList);
            } catch (err: any) {
                setError(err.message || 'Lỗi khi tải danh sách người dùng.');
            } finally {
                setLoading(false);
            }
        };

        fetchAllUsers();
    }, []);


    if (loading) {
        return <div>Đang tải danh sách người dùng...</div>;
    }

    if (error) {
        return <div>Lỗi: {error}</div>;
    }

    return (
        <div className="manage-user-container">
            <h2>Quản lý người dùng</h2>

            {loading && <div>Đang tải dữ liệu...</div>}
            {error && <div className="error-message">Lỗi: {error}</div>}

            {!loading && !error && (
                <>
                    {/* Danh sách Admin */}
                    <h3>Admins</h3>
                    <table className="user-table mat-elevation-z8">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Email</th>
                            </tr>
                        </thead>
                        <tbody>
                            {admins.length > 0 ? (
                                admins.map((admin) => (
                                    <tr key={admin._id}>
                                        <td>{admin._id}</td>
                                        <td>{admin.email}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={2}>Không có admin nào.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                    {/* Danh sách Users */}
                    <h3>Users</h3>
                    <table className="user-table mat-elevation-z8">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Email</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.length > 0 ? (
                                users.map((user) => (
                                    <tr key={user._id}>
                                        <td>{user._id}</td>
                                        <td>{user.email}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={2}>Không có user nào.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </>
            )}
        </div>
    );
}