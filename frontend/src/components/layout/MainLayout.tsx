import { Outlet } from 'react-router-dom';
import Header from '../../pages/Header/Header';

export default function MainLayout() {
    return (
        <>
            <Header />
            <Outlet />
        </>
    );
}
