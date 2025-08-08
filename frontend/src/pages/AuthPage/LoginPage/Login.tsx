import {
    TextField,
    Button,
    IconButton,
    InputAdornment,
    Typography,
    Box
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Login.scss';
import { useAuth } from '../../../contexts/auth.context';

export default function LoginPage() {
    const { login, loading } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [hide, setHide] = useState(true);
    const [loginError, setLoginError] = useState('');
    const handleLogin = async () => {
        if (!email || !password) {
            setLoginError('Email and password are required');
            return;
        }

        try {
            await login({ email, password });
            setLoginError('');
        } catch (err: any) {
            setLoginError(err.message || 'Đăng nhập thất bại');
        }
    };


    return (
        <Box className="auth-page" display="flex">
            <Box className="auth-left" flex={1} p={4}>
                <Typography variant="h3" gutterBottom>Welcome Back!</Typography>
                <Typography>Log in to access your account.</Typography>
            </Box>

            <Box className="auth-right" flex={1} p={4}>
                <Typography variant="h4">Login to BookStore</Typography>
                <Typography>Enter your details below</Typography>

                <Box mt={3}>
                    <TextField
                        label="Email"
                        type="email"
                        fullWidth
                        margin="normal"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        error={!email && loginError !== ''}
                        helperText={!email && loginError !== '' ? 'Email is required' : ''}
                    />

                    <TextField
                        label="Password"
                        type={hide ? 'password' : 'text'}
                        fullWidth
                        margin="normal"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        error={!password && loginError !== ''}
                        helperText={!password && loginError !== '' ? 'Password is required' : ''}
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton
                                        onClick={() => setHide(!hide)}
                                        aria-label="toggle password visibility"
                                    >
                                        {hide ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />

                    {loginError && (
                        <Typography color="error" mt={1}>
                            {loginError}
                        </Typography>
                    )}

                    <Button
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{ mt: 2 }}
                        onClick={handleLogin}
                        disabled={loading}
                    >
                        {loading ? 'Logging in...' : 'Log In'}
                    </Button>

                    <Typography variant="body2" mt={2}>
                        Don’t have an account?{' '}
                        <Link to="/register">Sign up</Link>
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
}
