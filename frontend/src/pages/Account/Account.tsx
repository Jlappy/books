import { Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/auth.context";
import './Account.scss'
import { Button, Card, CardContent, Typography } from "@mui/material";
export default function AccountPage() {
    const { currentUser, logout } = useAuth();

    if (!currentUser) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="account-page">
            <Card className="account-card">
                <CardContent>
                    <Typography variant="h5" gutterBottom>
                        Thông tin tài khoản
                    </Typography>

                    <Typography><strong>Email:</strong> {currentUser.email}</Typography>
                    <Typography><strong>Vai trò:</strong> {currentUser.role === 'admin' ? 'Quản trị viên' : 'Người dùng'}</Typography>

                    {/* Thêm thông tin khác nếu có */}

                    <div className="account-actions">
                        <Button variant="outlined" color="error" onClick={logout}>
                            Đăng xuất
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}