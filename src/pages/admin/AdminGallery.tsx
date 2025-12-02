import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import './AdminGallery.css';

const AdminGallery: React.FC = () => {
    const { gallery, addGalleryItem, deleteGalleryItem } = useAdmin();
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        image: '',
        category: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addGalleryItem(formData);
        setFormData({ title: '', image: '', category: '' });
        setShowForm(false);
    };

    // Fix pour l'erreur TypeScript
    const categories = Array.from(new Set(gallery.map(g => g.category)));

    return (
        <div className="admin-gallery">
            <div className="page-header">
                <h1>🖼️ Galerie des travaux</h1>
                <button className="btn-add" onClick={() => setShowForm(true)}>
                    ➕ Ajouter une image
                </button>
            </div>

            {gallery.length === 0 ? (
                <div className="empty-state">
                    <p>🖼️ Aucune image dans la galerie</p>
                    <button onClick={() => setShowForm(true)}>Ajouter votre première image</button>
                </div>
            ) : (
                <>
                    {categories.map(category => (
                        <div key={category} className="category-section">
                            <h2>{category}</h2>
                            <div className="gallery-grid">
                                {gallery.filter(g => g.category === category).map(item => (
                                    <div key={item.id} className="gallery-item">
                                        <div className="gallery-image">
                                            {item.image.startsWith('http') ? (
                                                <img src={item.image} alt={item.title} />
                                            ) : (
                                                <div className="emoji-placeholder">{item.image}</div>
                                            )}
                                        </div>
                                        <div className="gallery-info">
                                            <h3>{item.title}</h3>
                                            <p>{item.date}</p>
                                        </div>
                                        <button 
                                            className="btn-delete-item"
                                            onClick={() => deleteGalleryItem(item.id)}
                                        >
                                            🗑️
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </>
            )}

            {showForm && (
                <div className="modal-overlay" onClick={() => setShowForm(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>➕ Ajouter une image</h2>
                            <button onClick={() => setShowForm(false)}>✕</button>
                        </div>
                        <div className="modal-body">
                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label>Titre</label>
                                    <input 
                                        type="text" 
                                        value={formData.title} 
                                        onChange={e => setFormData({ ...formData, title: e.target.value })} 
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
                                <div className="form-group">
                                    <label>Catégorie</label>
                                    <input 
                                        type="text" 
                                        value={formData.category} 
                                        onChange={e => setFormData({ ...formData, category: e.target.value })} 
                                        required 
                                    />
                                </div>
                                <button type="submit" className="btn-submit">Ajouter</button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminGallery;