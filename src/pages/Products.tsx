import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import SEO from '../components/common/SEO';
import './Products.css';

const Products: React.FC = () => {
    const { addToCart } = useCart();
    const [showModal, setShowModal] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
    const [modalQuantity, setModalQuantity] = useState(1);
    const [modalFileName, setModalFileName] = useState('');
    const [modalNote, setModalNote] = useState('');
    const [addedMessage, setAddedMessage] = useState('');

    const products = [
        { id: 1, name: 'Cartes de visite standard', price: 25, image: '🎴', category: 'Cartes' },
        { id: 2, name: 'Cartes de visite premium', price: 45, image: '🎴', category: 'Cartes' },
        { id: 3, name: 'Flyers A5', price: 40, image: '📄', category: 'Flyers' },
        { id: 4, name: 'Flyers A4', price: 60, image: '📄', category: 'Flyers' },
        { id: 5, name: 'Cachet rond', price: 15, image: '🔖', category: 'Cachets' },
        { id: 6, name: 'Cachet rectangulaire', price: 18, image: '🔖', category: 'Cachets' },
        { id: 7, name: 'Affiche A3', price: 8, image: '🖼️', category: 'Affiches' },
        { id: 8, name: 'Affiche A2', price: 15, image: '🖼️', category: 'Affiches' },
    ];

    // Bloquer le scroll du body quand le modal est ouvert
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

    const openModal = (product: any) => {
        setSelectedProduct(product);
        setModalQuantity(1);
        setModalFileName('');
        setModalNote('');
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedProduct(null);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setModalFileName(file.name);
        }
    };

    const handleAddToCart = () => {
        if (!selectedProduct || modalQuantity < 1) return;

        addToCart({
            id: selectedProduct.id + '-' + Date.now(),
            productId: selectedProduct.id,
            name: selectedProduct.name,
            title: selectedProduct.name,
            price: selectedProduct.price,
            unit: selectedProduct.unit,
            fileName: modalFileName || undefined,
            note: modalNote || undefined
        }, modalQuantity);

        setAddedMessage(`✓ ${selectedProduct.name} ajouté au panier !`);
        setTimeout(() => setAddedMessage(''), 3000);
        closeModal();
    };

    const incrementQty = () => setModalQuantity(prev => prev + 1);
    const decrementQty = () => setModalQuantity(prev => (prev > 1 ? prev - 1 : 1));

    return (
        <>
            <SEO 
                title="Nos Produits - Imprimerie La Sirène"
                description="Consultez nos produits d'impression et commandez en ligne."
            />
            <main className="products-page">
                <section className="page-hero">
                    <h1>🛒 Nos Produits</h1>
                    <p>Découvrez notre catalogue de produits d'impression</p>
                </section>

                {addedMessage && (
                    <div className="added-notification">
                        {addedMessage}
                    </div>
                )}

                <section className="products-grid">
                    {products.map(product => (
                        <div key={product.id} className="product-card">
                            <div className="product-image">{product.image}</div>
                            <div className="product-info">
                                <span className="product-category">{product.category}</span>
                                <h3>{product.name}</h3>
                                <div className="product-price">
                                    <span className="price-amount">{product.price} DT</span>
                                </div>
                                <button 
                                    className="btn btn-primary"
                                    onClick={() => openModal(product)}
                                >
                                    Ajouter au panier
                                </button>
                            </div>
                        </div>
                    ))}
                </section>

                {/* Modal - NE SE FERME PAS AU SCROLL */}
                {showModal && selectedProduct && (
                    <div className="modal-overlay-fixed">
                        <div className="modal-container">
                            <div className="modal-content-scroll">
                                <button className="modal-close" onClick={closeModal}>✕</button>
                                
                                <div className="modal-header">
                                    <span className="modal-icon">{selectedProduct.image}</span>
                                    <h2>{selectedProduct.name}</h2>
                                </div>
                                
                                <div className="modal-price-display">
                                    <span className="label">Prix unitaire:</span>
                                    <span className="value">{selectedProduct.price} DT / {selectedProduct.unit}</span>
                                </div>

                                <div className="quantity-selector">
                                    <label>Quantité:</label>
                                    <div className="quantity-controls">
                                        <button type="button" className="qty-btn" onClick={decrementQty}>−</button>
                                        <input
                                            type="number"
                                            min="1"
                                            value={modalQuantity}
                                            onChange={(e) => setModalQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                            className="qty-input"
                                        />
                                        <button type="button" className="qty-btn" onClick={incrementQty}>+</button>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Joindre un fichier (optionnel)</label>
                                    <div className="file-upload">
                                        <input
                                            type="file"
                                            id="product-file"
                                            onChange={handleFileChange}
                                            accept=".pdf,.jpg,.jpeg,.png,.ai,.psd"
                                        />
                                        <label htmlFor="product-file" className="file-upload-label">
                                            📁 {modalFileName || 'Choisir un fichier (logo, design...)'}
                                        </label>
                                    </div>
                                    <span className="form-hint">PDF, JPG, PNG, AI, PSD acceptés</span>
                                </div>

                                <div className="form-group">
                                    <label>Note / Instructions (optionnel)</label>
                                    <textarea
                                        value={modalNote}
                                        onChange={(e) => setModalNote(e.target.value)}
                                        placeholder="Ex: Texte à imprimer, couleurs souhaitées..."
                                        rows={3}
                                        className="modal-textarea"
                                    ></textarea>
                                </div>

                                <div className="modal-total">
                                    <span className="label">Total:</span>
                                    <span className="value">{(selectedProduct.price * modalQuantity)} DT</span>
                                </div>

                                <div className="modal-actions">
                                    <button className="btn btn-secondary" onClick={closeModal}>
                                        Annuler
                                    </button>
                                    <button className="btn btn-primary" onClick={handleAddToCart}>
                                        🛒 Ajouter au panier
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </>
    );
};

export default Products;