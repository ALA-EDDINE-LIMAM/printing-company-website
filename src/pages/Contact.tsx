import React, { useState } from 'react';
import SEO from '../components/common/SEO';
import './Contact.css';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        setIsSubmitting(false);
        setShowSuccess(true);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });

        setTimeout(() => setShowSuccess(false), 5000);
    };

    return (
        <>
            <SEO 
                title="Contact - Imprimerie La Sirène" 
                description="Contactez Imprimerie La Sirène à Kélibia pour tous vos besoins d'impression"
            />
            <main className="contact-page">
                {/* Hero Section */}
                <section className="contact-hero">
                    <h1>📞 Nous Contacter</h1>
                    <p>Nous sommes là pour répondre à toutes vos questions</p>
                </section>

                {/* Success Message */}
                {showSuccess && (
                    <div className="success-notification" style={{
                        position: 'fixed',
                        top: '100px',
                        right: '20px',
                        background: 'linear-gradient(135deg, #10b981, #059669)',
                        color: 'white',
                        padding: '15px 25px',
                        borderRadius: '12px',
                        boxShadow: '0 10px 40px rgba(16, 185, 129, 0.4)',
                        zIndex: 1000,
                        animation: 'slideIn 0.3s ease-out'
                    }}>
                        ✅ Message envoyé avec succès !
                    </div>
                )}

                {/* Contact Content */}
                <section className="contact-content">
                    {/* Info Cards */}
                    <div className="contact-info">
                        <div className="info-card">
                            <span className="info-icon">📍</span>
                            <h3>Adresse</h3>
                            <p>Rue Mongi Slim<br/>Kélibia 8090, Tunisie</p>
                        </div>
                        <div className="info-card">
                            <span className="info-icon">📞</span>
                            <h3>Téléphone</h3>
                            <p><a href="tel:+21652908071">52 908 071</a></p>
                        </div>
                        <div className="info-card">
                            <span className="info-icon">📧</span>
                            <h3>Email</h3>
                            <p><a href="mailto:contact@sirene-imprimerie.tn">contact@sirene-imprimerie.tn</a></p>
                        </div>
                        <div className="info-card">
                            <span className="info-icon">⏰</span>
                            <h3>Horaires</h3>
                            <p>Lun - Ven: 8h - 18h<br/>Samedi: 8h - 13h</p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <h2>✉️ Envoyez-nous un message</h2>
                        
                        <div className="form-row">
                            <div className="form-group">
                                <label>👤 Nom complet</label>
                                <input 
                                    type="text" 
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Votre nom"
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label>📧 Email</label>
                                <input 
                                    type="email" 
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="votre@email.com"
                                    required 
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>📞 Téléphone</label>
                                <input 
                                    type="tel" 
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="XX XXX XXX"
                                />
                            </div>
                            <div className="form-group">
                                <label>📋 Sujet</label>
                                <select 
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Sélectionnez un sujet</option>
                                    <option value="devis">Demande de devis</option>
                                    <option value="commande">Suivi de commande</option>
                                    <option value="info">Informations</option>
                                    <option value="reclamation">Réclamation</option>
                                    <option value="autre">Autre</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>💬 Message</label>
                            <textarea 
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Décrivez votre demande en détail..."
                                rows={5}
                                required
                            />
                        </div>

                        <button 
                            type="submit" 
                            className="btn-submit"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>⏳ Envoi en cours...</>
                            ) : (
                                <>📤 Envoyer le message</>
                            )}
                        </button>
                    </form>
                </section>

                {/* Map Section */}
                <section className="map-section">
                    <h2>📍 Notre Emplacement</h2>
                    <div className="map-wrapper">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3193.8484553846397!2d10.863611315294!3d36.84675797993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd8b0a5b8b8b8b%3A0x0!2zUjNWUSs3RiBLw6lsaWJpYQ!5e0!3m2!1sfr!2stn!4v1234567890"
                            width="100%"
                            height="400"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Emplacement Imprimerie La Sirène"
                        ></iframe>
                    </div>
                </section>
            </main>
        </>
    );
};

export default Contact;
