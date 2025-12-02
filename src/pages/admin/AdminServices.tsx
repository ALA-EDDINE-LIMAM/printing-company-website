import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import './AdminServices.css';

const AdminServices: React.FC = () => {
    const { services, addService, updateService, deleteService } = useAdmin();
    const [showForm, setShowForm] = useState(false);
    const [editingService, setEditingService] = useState<any>(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        icon: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const serviceData = {
            ...formData,
            price: parseFloat(formData.price)
        };

        if (editingService) {
            updateService(editingService.id, serviceData);
        } else {
            addService(serviceData);
        }

        setFormData({ name: '', description: '', price: '', icon: '' });
        setEditingService(null);
        setShowForm(false);
    };

    const handleEdit = (service: any) => {
        setEditingService(service);
        setFormData({
            name: service.name,
            description: service.description,
            price: service.price.toString(),
            icon: service.icon
        });
        setShowForm(true);
    };

    return (
        <div className="admin-services">
            <div className="page-header">
                <h1>⚙️ Gestion des services</h1>
                <button className="btn-add" onClick={() => setShowForm(true)}>
                    ➕ Ajouter un service
                </button>
            </div>

            {services.length === 0 ? (
                <div className="empty-state">
                    <p>⚙️ Aucun service</p>
                    <button onClick={() => setShowForm(true)}>Ajouter votre premier service</button>
                </div>
            ) : (
                <div className="services-grid">
                    {services.map(service => (
                        <div key={service.id} className="service-card">
                            <div className="service-icon">{service.icon}</div>
                            <div className="service-info">
                                <h3>{service.name}</h3>
                                <p>{service.description}</p>
                                <span className="price">À partir de {service.price.toFixed(2)} DT</span>
                            </div>
                            <div className="service-actions">
                                <button className="btn-edit" onClick={() => handleEdit(service)}>
                                    ✏️ Modifier
                                </button>
                                <button className="btn-delete" onClick={() => deleteService(service.id)}>
                                    🗑️ Supprimer
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showForm && (
                <div className="modal-overlay" onClick={() => { setShowForm(false); setEditingService(null); }}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{editingService ? '✏️ Modifier' : '➕ Ajouter'} un service</h2>
                            <button onClick={() => { setShowForm(false); setEditingService(null); }}>✕</button>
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
                                    <label>Prix de base (DT)</label>
                                    <input 
                                        type="number" 
                                        step="0.01"
                                        value={formData.price} 
                                        onChange={e => setFormData({ ...formData, price: e.target.value })} 
                                        required 
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Icône (Emoji)</label>
                                    <input 
                                        type="text" 
                                        value={formData.icon} 
                                        onChange={e => setFormData({ ...formData, icon: e.target.value })} 
                                        placeholder="🖨️"
                                        required 
                                    />
                                </div>
                                <button type="submit" className="btn-submit">
                                    {editingService ? 'Mettre à jour' : 'Ajouter'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminServices;