import {
    TextField,
    Button,
    IconButton,
    InputAdornment,
    Typography,
    Box,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';

import './Register.scss';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/auth.context';
export default function RegisterPage() {
    const { register, loading } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [hidePassword, setHidePassword] = useState(true);
    const [hideConfirm, setHideConfirm] = useState(true);
    const [registerError, setRegisterError] = useState('');

    const handleRegister = async () => {
        if (!email || !password || !confirmPassword) {
            setRegisterError('Please fill in all fields');
            return;
        }

        if (password !== confirmPassword) {
            setRegisterError('Passwords do not match');
            return;
        }

        try {
            await register({ email, password });
            setRegisterError('');
            navigate('/login');
        } catch (err: any) {
            setRegisterError(err.message || 'Đăng ký thất bại');
        }
    };

    return (
        <Box className="auth-page" display="flex">
            <Box className="auth-left" flex={1} p={4}>
                <Typography variant="h3" gutterBottom>Welcome!</Typography>
                <Typography>Sign Up to access your account.</Typography>
            </Box>

            <Box className="auth-right" flex={1} p={4}>
                <Typography variant="h4">Sign Up to BookStore</Typography>
                <Typography>Enter your details below</Typography>

                <Box mt={3}>
                    <TextField
                        label="Email"
                        type="email"
                        fullWidth
                        margin="normal"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        error={!email && registerError !== ''}
                        helperText={!email && registerError !== '' ? 'Email is required' : ''}
                    />

                    <TextField
                        label="Password"
                        type={hidePassword ? 'password' : 'text'}
                        fullWidth
                        margin="normal"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        error={!password && registerError !== ''}
                        helperText={!password && registerError !== '' ? 'Password is required' : ''}
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton
                                        onClick={() => setHidePassword(!hidePassword)}
                                        aria-label="toggle password visibility"
                                    >
                                        {hidePassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            )
                        }}
                    />

                    <TextField
                        label="Confirm Password"
                        type={hideConfirm ? 'password' : 'text'}
                        fullWidth
                        margin="normal"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        error={!confirmPassword && registerError !== ''}
                        helperText={!confirmPassword && registerError !== '' ? 'Confirm Password is required' : ''}
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton
                                        onClick={() => setHideConfirm(!hideConfirm)}
                                        aria-label="toggle confirm password visibility"
                                    >
                                        {hideConfirm ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            )
                        }}
                    />

                    {registerError && (
                        <Typography color="error" mt={1}>
                            {registerError}
                        </Typography>
                    )}

                    <Button
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{ mt: 2 }}
                        onClick={handleRegister}
                        disabled={loading}
                    >
                        {loading ? 'Registering...' : 'Sign Up'}
                    </Button>

                    <Typography variant="body2" mt={2}>
                        Have an account?{' '}
                        <Link to="/login">Sign in</Link>
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
}
