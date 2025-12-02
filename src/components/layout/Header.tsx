import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import Logo from '../common/Logo';
import './Header.css';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { getItemCount } = useCart();
    const itemCount = getItemCount();

    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="logo-link">
                    <Logo size="small" className="logo-light" />
                </Link>

                <button 
                    className={`menu-toggle ${isMenuOpen ? 'open' : ''}`}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
                    <NavLink to="/" onClick={() => setIsMenuOpen(false)}>Accueil</NavLink>
                    <NavLink to="/services" onClick={() => setIsMenuOpen(false)}>Services</NavLink>
                    <NavLink to="/products" onClick={() => setIsMenuOpen(false)}>Produits</NavLink>
                    <NavLink to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</NavLink>
                </nav>

                <div className="header-actions">
                    <Link to="/cart" className="cart-link">
                        <span className="cart-icon">🛒</span>
                        {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
                    </Link>
                    <Link to="/admin/login" className="login-link" title="Espace Admin">
                        👤
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Header;