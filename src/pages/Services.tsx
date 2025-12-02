import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import SEO from '../components/common/SEO';
import './Services.css';

const services = [
    {
        id: 'cartes-visite',
        icon: '🎴',
        title: 'Cartes de Visite',
        description: 'Impression professionnelle sur papier premium 350g. Finitions brillantes, mates ou soft-touch disponibles.',
        features: ['Papier 350g', 'Recto/Verso', 'Coins arrondis en option'],
        price: 25,
        unit: 'pack de 100'
    },
    {
        id: 'flyers',
        icon: '📄',
        title: 'Flyers & Brochures',
        description: 'Communication visuelle impactante pour votre entreprise. Formats A4, A5, A6 disponibles.',
        features: ['Plusieurs formats', 'Papier couché', 'Pliage inclus'],
        price: 40,
        unit: 'pack de 500'
    },
    {
        id: 'cachets',
        icon: '🔖',
        title: 'Cachets',
        description: 'Cachets personnalisés auto-encreurs de qualité professionnelle.',
        features: ['Auto-encreur', 'Personnalisé', 'Livraison rapide'],
        price: 15,
        unit: 'pièce'
    },
    {
        id: 'factures',
        icon: '📋',
        title: 'Factures & Documents',
        description: 'Carnets de factures et documents officiels avec numérotation.',
        features: ['Numérotation', 'Duplicata', 'Format personnalisé'],
        price: 18,
        unit: 'carnet'
    },
    {
        id: 'affiches',
        icon: '🖼️',
        title: 'Affiches & Posters',
        description: 'Impressions grand format pour vos événements et publicités.',
        features: ['Grands formats', 'Haute résolution', 'Plastification'],
        price: 8,
        unit: 'pièce'
    },
    {
        id: 'reliure',
        icon: '📚',
        title: 'Reliure & Finition',
        description: 'Services de reliure professionnelle pour vos documents.',
        features: ['Reliure spirale', 'Thermocollée', 'Agrafage'],
        price: 5,
        unit: 'pièce'
    }
];

const Services: React.FC = () => {
    const { addToCart } = useCart();
    const [showModal, setShowModal] = useState(false);
    const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);
    const [quantity, setQuantity] = useState(1);
    const [file, setFile] = useState<File | null>(null);
    const [note, setNote] = useState('');
    const [showSuccess, setShowSuccess] = useState(false);

    // Bloquer le scroll quand le modal est ouvert
    useEffect(() => {
        if (showModal) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [showModal]);

    const openModal = (service: typeof services[0]) => {
        setSelectedService(service);
        setQuantity(1);
        setFile(null);
        setNote('');
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedService(null);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const removeFile = () => {
        setFile(null);
    };

    const handleSubmit = () => {
        if (!selectedService) return;

        addToCart({
            id: selectedService.id + '-' + Date.now(),
            productId: selectedService.id,
            name: selectedService.title,
            title: selectedService.title,
            price: selectedService.price,
            unit: selectedService.unit,
            fileName: file?.name,
            note: note || undefined
        }, quantity);

        closeModal();
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    };

    return (
        <>
            <SEO 
                title="Services - Imprimerie La Sirène" 
                description="Découvrez nos services d'impression professionnels"
            />
            <main className="services-page">
                {/* Hero Section */}
                <section className="services-hero">
                    <h1>🛠️ Nos Services</h1>
                    <p>Des solutions d'impression professionnelles pour tous vos besoins</p>
                </section>

                {/* Success Notification */}
                {showSuccess && (
                    <div className="success-notification">
                        <span>✅</span> Article ajouté au panier avec succès !
                    </div>
                )}

                {/* Services Grid */}
                <section className="services-section">
                    <div className="services-grid">
                        {services.map(service => (
                            <div key={service.id} className="service-box">
                                <div className="service-box-header">
                                    <span className="service-box-icon">{service.icon}</span>
                                    <h3>{service.title}</h3>
                                </div>
                                
                                <p className="service-box-description">{service.description}</p>
                                
                                <ul className="service-box-features">
                                    {service.features.map((feature, idx) => (
                                        <li key={idx}>
                                            <span className="check-icon">✓</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                
                                <div className="service-box-footer">
                                    <div className="service-box-price">
                                        <span className="price-amount">{service.price} DT</span>
                                        <span className="price-unit">/ {service.unit}</span>
                                    </div>
                                    <button 
                                        className="btn-order"
                                        onClick={() => openModal(service)}
                                    >
                                        <span>🛒</span> Commander
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Order Modal */}
                {showModal && selectedService && (
                    <div className="modal-overlay" onClick={closeModal}>
                        <div className="modal-box" onClick={e => e.stopPropagation()}>
                            <button className="modal-close" onClick={closeModal}>✕</button>
                            
                            <div className="modal-header">
                                <span className="modal-icon">{selectedService.icon}</span>
                                <div className="modal-header-text">
                                    <h2>{selectedService.title}</h2>
                                    <p className="modal-price">{selectedService.price} DT / {selectedService.unit}</p>
                                </div>
                            </div>

                            <div className="modal-body">
                                {/* Quantity Selector */}
                                <div className="form-group">
                                    <label>📦 Quantité</label>
                                    <div className="quantity-selector">
                                        <button 
                                            type="button"
                                            className="qty-btn"
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        >
                                            −
                                        </button>
                                        <input 
                                            type="number" 
                                            value={quantity}
                                            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                            min="1"
                                            className="qty-input"
                                        />
                                        <button 
                                            type="button"
                                            className="qty-btn"
                                            onClick={() => setQuantity(quantity + 1)}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                {/* File Upload */}
                                <div className="form-group">
                                    <label>📁 Joindre votre fichier (optionnel)</label>
                                    <div className="file-upload-wrapper">
                                        {!file ? (
                                            <label className="file-upload-area">
                                                <input 
                                                    type="file" 
                                                    onChange={handleFileChange}
                                                    accept=".pdf,.jpg,.jpeg,.png,.ai,.psd,.eps"
                                                    hidden
                                                />
                                                <div className="file-upload-content">
                                                    <span className="upload-icon">📤</span>
                                                    <span className="upload-text">Cliquez pour sélectionner un fichier</span>
                                                    <span className="upload-hint">PDF, JPG, PNG, AI, PSD (Max 50MB)</span>
                                                </div>
                                            </label>
                                        ) : (
                                            <div className="file-selected">
                                                <span className="file-icon">📄</span>
                                                <span className="file-name">{file.name}</span>
                                                <button 
                                                    type="button" 
                                                    className="file-remove"
                                                    onClick={removeFile}
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Note */}
                                <div className="form-group">
                                    <label>📝 Instructions spéciales (optionnel)</label>
                                    <textarea 
                                        value={note}
                                        onChange={(e) => setNote(e.target.value)}
                                        placeholder="Ex: Coins arrondis, finition mate, couleurs spécifiques..."
                                        rows={3}
                                        className="modal-textarea"
                                    />
                                </div>

                                {/* Total */}
                                <div className="modal-total">
                                    <span className="total-label">Total:</span>
                                    <span className="total-amount">{selectedService.price * quantity} DT</span>
                                </div>
                            </div>

                            <div className="modal-footer">
                                <button className="btn-cancel" onClick={closeModal}>
                                    Annuler
                                </button>
                                <button className="btn-add-cart" onClick={handleSubmit}>
                                    🛒 Ajouter au panier
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </>
    );
};

export default Services;