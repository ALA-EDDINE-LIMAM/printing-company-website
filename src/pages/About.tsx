import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';

const About: React.FC = () => {
    return (
        <>
            <SEO 
                title="À Propos - Imprimerie La Sirène"
                description="Découvrez Imprimerie La Sirène, votre partenaire d'impression de confiance à Kélibia depuis des années."
            />
            <main className="about-page">
                <section className="page-header">
                    <h1>À Propos de Nous</h1>
                    <p>Votre partenaire d'impression de confiance à Kélibia</p>
                </section>

                <section className="page-section">
                    <div className="about-intro">
                        <div className="about-text">
                            <h2>🧜‍♀️ Imprimerie La Sirène</h2>
                            <p>
                                Située au cœur de Kélibia, <strong>Imprimerie La Sirène</strong> est votre 
                                partenaire de confiance pour tous vos besoins d'impression depuis des années.
                            </p>
                            <p>
                                Nous combinons expertise technique et service personnalisé pour offrir 
                                des solutions d'impression de haute qualité à des prix compétitifs.
                            </p>
                            <p>
                                Notre équipe passionnée s'engage à transformer vos idées en réalité, 
                                que ce soit pour des cartes de visite, des flyers, des documents 
                                officiels ou des invitations personnalisées.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="page-section section-alt">
                    <div className="section-header">
                        <h2>Nos Valeurs</h2>
                        <p>Ce qui nous distingue</p>
                    </div>
                    <div className="values-grid">
                        <div className="value-box">
                            <span className="value-icon">🎯</span>
                            <h3>Qualité</h3>
                            <p>Nous utilisons des matériaux premium et des équipements modernes pour garantir des résultats impeccables.</p>
                        </div>
                        <div className="value-box">
                            <span className="value-icon">⚡</span>
                            <h3>Rapidité</h3>
                            <p>Nous respectons vos délais avec un service rapide et efficace, même pour les commandes urgentes.</p>
                        </div>
                        <div className="value-box">
                            <span className="value-icon">💡</span>
                            <h3>Créativité</h3>
                            <p>Notre équipe vous accompagne avec des conseils créatifs pour des designs qui se démarquent.</p>
                        </div>
                        <div className="value-box">
                            <span className="value-icon">🤝</span>
                            <h3>Proximité</h3>
                            <p>Un service client chaleureux et personnalisé, à l'écoute de vos besoins spécifiques.</p>
                        </div>
                    </div>
                </section>

                <section className="page-section">
                    <div className="section-header">
                        <h2>Notre Expertise</h2>
                        <p>Des services complets pour tous vos projets</p>
                    </div>
                    <div className="expertise-grid">
                        <div className="expertise-item">
                            <span>🎴</span>
                            <span>Cartes de visite</span>
                        </div>
                        <div className="expertise-item">
                            <span>📄</span>
                            <span>Flyers & Brochures</span>
                        </div>
                        <div className="expertise-item">
                            <span>🔖</span>
                            <span>Cachets & Tampons</span>
                        </div>
                        <div className="expertise-item">
                            <span>📋</span>
                            <span>Factures & Bons</span>
                        </div>
                        <div className="expertise-item">
                            <span>💌</span>
                            <span>Invitations</span>
                        </div>
                        <div className="expertise-item">
                            <span>🖼️</span>
                            <span>Affiches</span>
                        </div>
                        <div className="expertise-item">
                            <span>✉️</span>
                            <span>Enveloppes</span>
                        </div>
                        <div className="expertise-item">
                            <span>📅</span>
                            <span>Calendriers</span>
                        </div>
                    </div>
                </section>

                <section className="page-section section-alt">
                    <div className="cta-box">
                        <h2>Prêt à démarrer votre projet ?</h2>
                        <p>Contactez-nous dès aujourd'hui pour un devis gratuit</p>
                        <div className="cta-buttons">
                            <Link to="/get-quote" className="btn btn-primary">
                                📋 Demander un devis
                            </Link>
                            <a href="tel:+21652908071" className="btn btn-secondary">
                                📞 52 908 071
                            </a>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
};

export default About;