import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart, CartItem } from '../context/CartContext';
import { createOrder } from '../services/api';
import { Helmet } from 'react-helmet-async';
import './Cart.css';

const Cart: React.FC = () => {
    const { cart, removeFromCart, updateQuantity, clearCart, getTotal } = useCart();
    const navigate = useNavigate();
    
    const [isCheckout, setIsCheckout] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(false);
    const [error, setError] = useState('');
    
    const [formData, setFormData] = useState({
        customer_name: '',
        customer_email: '',
        customer_phone: '',
        customer_address: '',
        notes: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmitOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        try {
            const orderData = {
                customer_name: formData.customer_name,
                customer_email: formData.customer_email,
                customer_phone: formData.customer_phone,
                customer_address: formData.customer_address,
                total_amount: getTotal(),
                notes: formData.notes
            };

            // Utiliser productId (UUID) au lieu de id
            const orderItems = cart.map((item: CartItem) => ({
                id: item.productId || item.id,  // Utiliser productId s'il existe
                quantity: item.quantity,
                price: item.price,
                options: {
                    fileName: item.fileName,
                    note: item.note,
                    unit: item.unit
                }
            }));

            await createOrder(orderData, orderItems);
            
            setOrderSuccess(true);
            clearCart();
            
            setTimeout(() => {
                navigate('/');
            }, 3000);
            
        } catch (err: any) {
            console.error('Erreur commande:', err);
            setError(err.message || 'Erreur lors de la commande. Veuillez réessayer.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const cartTitle = `Panier (${cart.length}) - La Sirène`;

    if (orderSuccess) {
        return (
            <div className="cart-page">
                <Helmet>
                    <title>Commande confirmée - La Sirène</title>
                </Helmet>
                <div className="order-success">
                    <div className="success-icon">✅</div>
                    <h2>Commande envoyée avec succès !</h2>
                    <p>Merci pour votre commande. Nous vous contacterons bientôt.</p>
                    <p>Vous allez être redirigé vers l'accueil...</p>
                </div>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="cart-page">
                <Helmet>
                    <title>Panier - La Sirène</title>
                </Helmet>
                <div className="empty-cart">
                    <div className="empty-icon">🛒</div>
                    <h2>Votre panier est vide</h2>
                    <p>Découvrez nos produits et services d'impression</p>
                    <Link to="/products" className="btn-primary">
                        Voir nos produits
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <Helmet>
                <title>{cartTitle}</title>
            </Helmet>
            
            <div className="cart-container">
                <h1>🛒 Mon Panier</h1>

                {!isCheckout ? (
                    <>
                        <div className="cart-items">
                            {cart.map((item: CartItem) => (
                                <div key={item.id} className="cart-item">
                                    <div className="item-image">
                                        {item.image_url ? (
                                            <img src={item.image_url} alt={item.name} />
                                        ) : (
                                            <div className="placeholder-image">📦</div>
                                        )}
                                    </div>
                                    <div className="item-details">
                                        <h3>{item.name || item.title}</h3>
                                        <p className="item-price">{item.price.toFixed(2)} DT</p>
                                        {item.unit && <p className="item-unit">/ {item.unit}</p>}
                                        {item.fileName && <p className="item-file">📄 {item.fileName}</p>}
                                        {item.note && <p className="item-note">📝 {item.note}</p>}
                                    </div>
                                    <div className="item-quantity">
                                        <button 
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            disabled={item.quantity <= 1}
                                        >
                                            -
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                            +
                                        </button>
                                    </div>
                                    <div className="item-total">
                                        {(item.price * item.quantity).toFixed(2)} DT
                                    </div>
                                    <button 
                                        className="btn-remove"
                                        onClick={() => removeFromCart(item.id)}
                                    >
                                        🗑️
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="cart-summary">
                            <div className="summary-row total">
                                <span>Total</span>
                                <span>{getTotal().toFixed(2)} DT</span>
                            </div>
                            <button 
                                className="btn-checkout"
                                onClick={() => setIsCheckout(true)}
                            >
                                Commander 📦
                            </button>
                            <Link to="/products" className="btn-continue">
                                Continuer mes achats
                            </Link>
                        </div>
                    </>
                ) : (
                    <div className="checkout-form">
                        <h2>📋 Informations de livraison</h2>
                        
                        {error && <div className="error-message">{error}</div>}
                        
                        <form onSubmit={handleSubmitOrder}>
                            <div className="form-group">
                                <label>Nom complet *</label>
                                <input
                                    type="text"
                                    name="customer_name"
                                    value={formData.customer_name}
                                    onChange={handleInputChange}
                                    placeholder="Votre nom"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Email *</label>
                                <input
                                    type="email"
                                    name="customer_email"
                                    value={formData.customer_email}
                                    onChange={handleInputChange}
                                    placeholder="votre@email.com"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Téléphone *</label>
                                <input
                                    type="tel"
                                    name="customer_phone"
                                    value={formData.customer_phone}
                                    onChange={handleInputChange}
                                    placeholder="XX XXX XXX"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Adresse de livraison</label>
                                <input
                                    type="text"
                                    name="customer_address"
                                    value={formData.customer_address}
                                    onChange={handleInputChange}
                                    placeholder="Votre adresse"
                                />
                            </div>

                            <div className="form-group">
                                <label>Notes / Instructions</label>
                                <textarea
                                    name="notes"
                                    value={formData.notes}
                                    onChange={handleInputChange}
                                    placeholder="Instructions spéciales pour votre commande..."
                                    rows={3}
                                />
                            </div>

                            <div className="order-summary">
                                <h3>Récapitulatif</h3>
                                {cart.map((item: CartItem) => (
                                    <div key={item.id} className="summary-item">
                                        <span>{item.name || item.title} x{item.quantity}</span>
                                        <span>{(item.price * item.quantity).toFixed(2)} DT</span>
                                    </div>
                                ))}
                                <div className="summary-total">
                                    <span>Total</span>
                                    <span>{getTotal().toFixed(2)} DT</span>
                                </div>
                            </div>

                            <div className="checkout-actions">
                                <button 
                                    type="button" 
                                    className="btn-back"
                                    onClick={() => setIsCheckout(false)}
                                >
                                    ← Retour
                                </button>
                                <button 
                                    type="submit" 
                                    className="btn-submit"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'Envoi en cours...' : 'Confirmer la commande ✓'}
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;