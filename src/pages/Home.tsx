import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
    return (
        <main className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1>🧜‍♀️ Imprimerie La Sirène</h1>
                    <h2>Votre Partenaire d'Impression à Kélibia</h2>
                    <p>
                        Des solutions d'impression de qualité supérieure pour tous vos besoins.
                        Cartes de visite, flyers, brochures, cachets et bien plus encore.
                    </p>
                    <div className="hero-buttons">
                        <Link to="/products" className="btn btn-primary">
                            🛒 Voir nos produits
                        </Link>
                        <Link to="/contact" className="btn btn-secondary">
                            📋 Demander un devis
                        </Link>
                    </div>
                    <div className="hero-contact">
                        <a href="tel:+21652908071" className="hero-phone">
                            📞 52 908 071
                        </a>
                    </div>
                </div>
            </section>

            {/* Services Preview */}
            <section className="page-section">
                <div className="section-header">
                    <h2>Nos Services</h2>
                    <p>Une gamme complète de solutions d'impression professionnelles</p>
                </div>
                <div className="services-preview">
                    <div className="card service-card">
                        <div className="service-icon">🎴</div>
                        <h3>Cartes de Visite</h3>
                        <p>Impression professionnelle sur papier premium 350g</p>
                        <span className="service-price">À partir de 25 DT</span>
                    </div>
                    <div className="card service-card">
                        <div className="service-icon">📄</div>
                        <h3>Flyers & Brochures</h3>
                        <p>Communication visuelle impactante pour votre entreprise</p>
                        <span className="service-price">À partir de 40 DT</span>
                    </div>
                    <div className="card service-card">
                        <div className="service-icon">🔖</div>
                        <h3>Cachets</h3>
                        <p>Cachets personnalisés auto-encreurs de qualité</p>
                        <span className="service-price">À partir de 15 DT</span>
                    </div>
                    <div className="card service-card">
                        <div className="service-icon">📋</div>
                        <h3>Factures & Documents</h3>
                        <p>Carnets de factures et documents officiels</p>
                        <span className="service-price">À partir de 18 DT</span>
                    </div>
                </div>
                <div className="section-cta">
                    <Link to="/services" className="btn btn-primary">
                        Voir tous nos services →
                    </Link>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="page-section section-alt">
                <div className="section-header">
                    <h2>Pourquoi Nous Choisir ?</h2>
                    <p>Notre engagement envers la qualité et la satisfaction client</p>
                </div>
                <div className="features">
                    <div className="feature">
                        <div className="feature-icon">⚡</div>
                        <h3>Rapidité</h3>
                        <p>Service rapide et efficace, livraison en 24-48h</p>
                    </div>
                    <div className="feature">
                        <div className="feature-icon">✨</div>
                        <h3>Qualité Premium</h3>
                        <p>Matériaux de haute qualité et finitions soignées</p>
                    </div>
                    <div className="feature">
                        <div className="feature-icon">💰</div>
                        <h3>Prix Compétitifs</h3>
                        <p>Les meilleurs tarifs du marché à Kélibia</p>
                    </div>
                    <div className="feature">
                        <div className="feature-icon">🤝</div>
                        <h3>Service Client</h3>
                        <p>Accompagnement personnalisé et conseils d'experts</p>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="page-section stats-section">
                <div className="stats-container">
                    <div className="stat-item">
                        <span className="stat-number">10+</span>
                        <span className="stat-label">Années d'expérience</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">5000+</span>
                        <span className="stat-label">Clients satisfaits</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">15000+</span>
                        <span className="stat-label">Projets réalisés</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">100%</span>
                        <span className="stat-label">Satisfaction garantie</span>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="page-section map-section">
                <div className="section-header">
                    <h2>📍 Nous Trouver</h2>
                    <p>Rendez-nous visite à Kélibia</p>
                </div>
                
                <div className="map-container-home">
                    <div className="map-wrapper">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3193.8484553846397!2d10.863611315294!3d36.84675797993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd8b0a5b8b8b8b%3A0x0!2zUjNWUSs3RiBLw6lsaWJpYQ!5e0!3m2!1sfr!2stn!4v1234567890"
                            width="100%"
                            height="350"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Emplacement Imprimerie La Sirène"
                        ></iframe>
                    </div>
                    
                    <div className="map-info-cards">
                        <div className="map-info-card">
                            <span className="map-info-icon">📍</span>
                            <div>
                                <strong>Adresse</strong>
                                <p>Rue Mongi Slim, Kélibia 8090</p>
                            </div>
                        </div>
                        <div className="map-info-card">
                            <span className="map-info-icon">📞</span>
                            <div>
                                <strong>Téléphone</strong>
                                <p><a href="tel:+21652908071">52 908 071</a></p>
                            </div>
                        </div>
                        <div className="map-info-card">
                            <span className="map-info-icon">⏰</span>
                            <div>
                                <strong>Horaires</strong>
                                <p>Lun-Ven: 8h-18h | Sam: 8h-13h</p>
                            </div>
                        </div>
                    </div>

                    <a 
                        href="https://maps.app.goo.gl/firrWcd6zAvSp1PC6" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                    >
                        🗺️ Ouvrir dans Google Maps
                    </a>
                </div>
            </section>
        </main>
    );
};

export default Home;