import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header: React.FC = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    const isActive = (path: string) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="logo">
                    <span className="logo-icon">🧜‍♀️</span>
                    <span className="logo-text">Imprimerie La Sirène</span>
                </Link>

                <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? '✕' : '☰'}
                </button>

                <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
                    <Link to="/" className={`nav-link ${isActive('/')}`} onClick={() => setMenuOpen(false)}>
                        Accueil
                    </Link>
                    <Link to="/services" className={`nav-link ${isActive('/services')}`} onClick={() => setMenuOpen(false)}>
                        Services
                    </Link>
                    <Link to="/products" className={`nav-link ${isActive('/products')}`} onClick={() => setMenuOpen(false)}>
                        Produits
                    </Link>
                    <Link to="/contact" className={`nav-link ${isActive('/contact')}`} onClick={() => setMenuOpen(false)}>
                        Contact
                    </Link>
                    <Link to="/cart" className={`nav-link cart-link ${isActive('/cart')}`} onClick={() => setMenuOpen(false)}>
                        🛒
                    </Link>
                    <Link to="/admin" className="nav-link admin-link" onClick={() => setMenuOpen(false)}>
                        👤 Admin
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;