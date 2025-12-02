import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h3>🧜‍♀️ Imprimerie La Sirène</h3>
                    <p>Votre partenaire d'impression de confiance à Kélibia.</p>
                </div>

                <div className="footer-section">
                    <h4>Liens Rapides</h4>
                    <ul>
                        <li><Link to="/">Accueil</Link></li>
                        <li><Link to="/services">Services</Link></li>
                        <li><Link to="/products">Produits</Link></li>
                        <li><Link to="/get-quote">Devis Gratuit</Link></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>Contact</h4>
                    <ul>
                        <li>📍 Rue Mongi Slim, Kélibia 8090</li>
                        <li>📞 <a href="tel:+21652908071">52 908 071</a></li>
                        <li>⏰ Lun-Ven: 8h-18h | Sam: 8h-13h</li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>Nous Trouver</h4>
                    <a 
                        href="https://maps.app.goo.gl/firrWcd6zAvSp1PC6" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="map-link"
                    >
                        🗺️ Voir sur Google Maps
                    </a>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {currentYear} Imprimerie La Sirène - Kélibia. Tous droits réservés.</p>
                <p className="developer-credit">
                    Développé avec ❤️ par <a href="https://www.linkedin.com/in/alaa-limam-777937242/" target="_blank" rel="noopener noreferrer">Ala Eddine Limam</a>
                </p>
            </div>
        </footer>
    );
};

export default Footer;