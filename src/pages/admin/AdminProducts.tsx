import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import './AdminProducts.css';

const AdminProducts: React.FC = () => {
    const { products, addProduct, updateProduct, deleteProduct } = useAdmin();
    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState<any>(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        category: '',
        image: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const productData = {
            ...formData,
            price: parseFloat(formData.price)
        };

        if (editingProduct) {
            updateProduct(editingProduct.id, productData);
        } else {
            addProduct(productData);
        }

        setFormData({ name: '', description: '', price: '', category: '', image: '' });
        setEditingProduct(null);
        setShowForm(false);
    };

    const handleEdit = (product: any) => {
        setEditingProduct(product);
        setFormData({
            name: product.name,
            description: product.description,
            price: product.price.toString(),
            category: product.category,
            image: product.image
        });
        setShowForm(true);
    };

    return (
        <div className="admin-products">
            <div className="page-header">
                <h1>🛍️ Gestion des produits</h1>
                <button className="btn-add" onClick={() => setShowForm(true)}>
                    ➕ Ajouter un produit
                </button>
            </div>

            {products.length === 0 ? (
                <div className="empty-state">
                    <p>🛍️ Aucun produit</p>
                    <button onClick={() => setShowForm(true)}>Ajouter votre premier produit</button>
                </div>
            ) : (
                <div className="products-grid">
                    {products.map(product => (
                        <div key={product.id} className="product-card">
                            <div className="product-image">
                                {product.image.startsWith('http') ? (
                                    <img src={product.image} alt={product.name} />
                                ) : (
                                    <span className="emoji">{product.image}</span>
                                )}
                            </div>
                            <div className="product-info">
                                <h3>{product.name}</h3>
                                <p className="category">{product.category}</p>
                                <p className="description">{product.description}</p>
                                <p className="price">{product.price.toFixed(2)} DT</p>
                            </div>
                            <div className="product-actions">
                                <button className="btn-edit" onClick={() => handleEdit(product)}>
                                    ✏️ Modifier
                                </button>
                                <button className="btn-delete" onClick={() => deleteProduct(product.id)}>
                                    🗑️ Supprimer
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showForm && (
                <div className="modal-overlay" onClick={() => { setShowForm(false); setEditingProduct(null); }}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{editingProduct ? '✏️ Modifier' : '➕ Ajouter'} un produit</h2>
                            <button onClick={() => { setShowForm(false); setEditingProduct(null); }}>✕</button>
                        </div>
                        <div className="modal-body">
                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label>Nom</label>
                                    <input 
                                        type="text" 
                                        value={formData.name} 
                                        onChange={e => setFormData({ ...formData, name: e.target.value })} 
                                        required 
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Description</label>
                                    <textarea 
                                        value={formData.description} 
                                        onChange={e => setFormData({ ...formData, description: e.target.value })} 
                                        required 
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Prix (DT)</label>
                                    <input 
                                        type="number" 
                                        step="0.01"
                                        value={formData.price} 
                                        onChange={e => setFormData({ ...formData, price: e.target.value })} 
                                        required 
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Catégorie</label>
                                    <input 
                                        type="text" 
                                        value={formData.category} 
                                        onChange={e => setFormData({ ...formData, category: e.target.value })} 
                                        required 
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Image (URL ou Emoji)</label>
                                    <input 
                                        type="text" 
                                        value={formData.image} 
                                        onChange={e => setFormData({ ...formData, image: e.target.value })} 
                                        required 
                                    />
                                </div>
                                <button type="submit" className="btn-submit">
                                    {editingProduct ? 'Mettre à jour' : 'Ajouter'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminProducts;