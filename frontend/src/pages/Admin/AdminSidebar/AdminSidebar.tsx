import {
    Drawer,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar,
    Typography,
} from '@mui/material';
import { NavLink, useNavigate } from 'react-router-dom';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';

const drawerWidth = 240;

const navItems = [
    {
        label: 'Quản lý sách',
        icon: <MenuBookIcon />,
        path: '/dashboard/books',
    },
    {
        label: 'Quản lý đơn hàng',
        icon: <ShoppingCartIcon />,
        path: '/dashboard/orders',
    },
    {
        label: 'OpenLibrary',
        icon: <CloudDownloadIcon />,
        path: '/dashboard/openlibrary-search',
    },
    {
        label: 'Users',
        icon: <SupervisorAccountIcon />,
        path: '/dashboard/users',
    }
];

export default function AdminSidebar() {
    const navigate = useNavigate();

    const goToDashboard = () => {
        navigate('/dashboard');
    };

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                [`& .MuiDrawer-paper`]: {
                    width: drawerWidth,
                    boxSizing: 'border-box',
                    mt: '60px',
                },
            }}
        >
            <Toolbar
                onClick={goToDashboard}
                sx={{
                    bgcolor: 'primary.main',
                    color: 'white',
                    cursor: 'pointer',
                }}
            >
                <Typography variant="h6" noWrap>
                    Quản Trị
                </Typography>
            </Toolbar>

            <List>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        style={({ isActive }) => ({
                            textDecoration: 'none',
                            color: isActive ? '#1976d2' : 'inherit',
                            backgroundColor: isActive ? '#f0f0f0' : 'transparent',
                        })}
                    >
                        <ListItemButton>
                            <ListItemIcon>{item.icon}</ListItemIcon>
                            <ListItemText primary={item.label} />
                        </ListItemButton>
                    </NavLink>
                ))}
            </List>
        </Drawer>
    );
}
