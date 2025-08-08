import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/auth.context';
import './Header.scss';
import { useSearch } from '../../contexts/search.context';
import { useState } from 'react';
import { useBookContext } from '../../contexts/book.context';
export default function Header() {
    const { currentUser, logout } = useAuth();
    const { searchTerm, setSearchTerm } = useSearch();
    const [inputValue, setInputValue] = useState(searchTerm);
    const navigate = useNavigate();
    const { searchBooksInDb } = useBookContext();

    const handleSearch = async () => {
        {
            const trimmed = inputValue.trim();
            setSearchTerm(trimmed);
            navigate(`/?q=${encodeURIComponent(trimmed)}`);
            if (trimmed) {
                await searchBooksInDb(trimmed);
            }

        };
    }

    const shouldShowSearchBar = !location.pathname.startsWith('/dashboard');

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <header className="navbar">
            <nav className="navbar-container">

                <Link to="/?page=1" className="navbar-logo-wrapper">
                    <span className="logo">📚 BookStore</span>
                </Link>

                <div className="navbar-spacer"></div>

                {shouldShowSearchBar && (
                    <div className="search-section">
                        <div className="search-input-wrapper">
                            <input
                                type="text"
                                id="searchTerm"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Tìm kiếm sách..."
                                className="search-input"
                            />
                            <button className="search-button" onClick={handleSearch}>
                                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </button>
                        </div>
                    </div>
                )}

                <div className="navbar-spacer"></div>

                <div className="navbar-menu">
                    {currentUser ? (
                        <div className="user-menu">
                            {currentUser.role !== 'admin' && (
                                <>
                                    <Link to="/favorites" className="nav-button">Favorites</Link>
                                    <Link to="/cart" className="nav-button">Cart</Link>
                                </>
                            )}

                            {currentUser.role === 'admin' && (
                                <Link to="/dashboard" className="nav-button">Dashboard</Link>
                            )}

                            <Link to="/account" className="nav-button">Account</Link>
                            <button className="nav-button-logout" onClick={logout}>Logout</button>
                        </div>
                    ) : (
                        <div className="guest-menu">
                            <Link to="/login" className="nav-button">Login</Link>
                            <Link to="/register" className="nav-button">Register</Link>
                        </div>
                    )}
                </div>
            </nav>
        </header>
    );
}