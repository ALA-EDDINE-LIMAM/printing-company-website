import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../common/Logo';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-section footer-brand">
                    <Logo size="medium" />
                    <p>Votre partenaire d'impression professionnelle à Kélibia depuis des années.</p>
                </div>

                <div className="footer-section">
                    <h4>Navigation</h4>
                    <Link to="/">Accueil</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/products">Produits</Link>
                    <Link to="/contact">Contact</Link>
                </div>

                <div className="footer-section">
                    <h4>Contact</h4>
                    <p>📍 Rue Mongi Slim, Kélibia 8090</p>
                    <p>📞 <a href="tel:+21652908071">52 908 071</a></p>
                    <p>📧 contact@sirene-imprimerie.tn</p>
                </div>

                <div className="footer-section">
                    <h4>Horaires</h4>
                    <p>Lun - Ven: 8h - 18h</p>
                    <p>Samedi: 8h - 13h</p>
                    <p>Dimanche: Fermé</p>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2024 La Sirène - Imprimerie & Design. Tous droits réservés.</p>
            </div>
        </footer>
    );
};

export default Footer;