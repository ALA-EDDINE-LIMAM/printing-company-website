import React, { useState, useEffect } from 'react';
import { getOrders, updateOrderStatus, deleteOrder, getOrderById } from '../../services/api';
import './AdminOrders.css';

interface OrderItem {
    id: string;
    quantity: number;
    price: number;
    options?: any;
    products?: {
        name: string;
        image_url?: string;
    };
}

interface Order {
    id: string;
    customer_name: string;
    customer_email: string;
    customer_phone: string;
    customer_address?: string;
    total_amount: number;
    status: string;
    notes?: string;
    created_at: string;
    order_items?: OrderItem[];
}

const AdminOrders: React.FC = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [showModal, setShowModal] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
    const [filterStatus, setFilterStatus] = useState<string>('all');

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            const data = await getOrders();
            setOrders(data || []);
        } catch (error) {
            console.error('Erreur chargement commandes:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (orderId: string, newStatus: string) => {
        try {
            await updateOrderStatus(orderId, newStatus);
            setOrders(orders.map(order => 
                order.id === orderId ? { ...order, status: newStatus } : order
            ));
            if (selectedOrder?.id === orderId) {
                setSelectedOrder({ ...selectedOrder, status: newStatus });
            }
        } catch (error) {
            console.error('Erreur mise à jour statut:', error);
            alert('Erreur lors de la mise à jour du statut');
        }
    };

    const handleDelete = async (orderId: string) => {
        try {
            await deleteOrder(orderId);
            setOrders(orders.filter(order => order.id !== orderId));
            setShowDeleteConfirm(null);
            if (selectedOrder?.id === orderId) {
                setShowModal(false);
                setSelectedOrder(null);
            }
        } catch (error) {
            console.error('Erreur suppression:', error);
            alert('Erreur lors de la suppression');
        }
    };

    const openOrderDetails = async (order: Order) => {
        try {
            const fullOrder = await getOrderById(order.id);
            setSelectedOrder(fullOrder);
            setShowModal(true);
        } catch (error) {
            console.error('Erreur chargement détails:', error);
            setSelectedOrder(order);
            setShowModal(true);
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'pending': return 'En attente';
            case 'confirmed': return 'Confirmée';
            case 'processing': return 'En cours';
            case 'completed': return 'Terminée';
            case 'cancelled': return 'Annulée';
            default: return status;
        }
    };

    const getStatusClass = (status: string) => {
        switch (status) {
            case 'pending': return 'status-pending';
            case 'confirmed': return 'status-confirmed';
            case 'processing': return 'status-processing';
            case 'completed': return 'status-completed';
            case 'cancelled': return 'status-cancelled';
            default: return '';
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const filteredOrders = filterStatus === 'all' 
        ? orders 
        : orders.filter(order => order.status === filterStatus);

    if (loading) {
        return (
            <div className="admin-orders">
                <div className="loading">Chargement des commandes...</div>
            </div>
        );
    }

    return (
        <div className="admin-orders">
            <div className="page-header">
                <h1>📦 Gestion des Commandes</h1>
                <div className="header-stats">
                    <span className="total-orders">{orders.length} commandes</span>
                    <span className="pending-count">
                        {orders.filter(o => o.status === 'pending').length} en attente
                    </span>
                </div>
            </div>

            {/* Filtres */}
            <div className="filters-bar">
                <div className="filter-group">
                    <label>Filtrer par statut :</label>
                    <select 
                        value={filterStatus} 
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="all">Tous</option>
                        <option value="pending">En attente</option>
                        <option value="confirmed">Confirmée</option>
                        <option value="processing">En cours</option>
                        <option value="completed">Terminée</option>
                        <option value="cancelled">Annulée</option>
                    </select>
                </div>
            </div>

            {/* Liste des commandes */}
            {filteredOrders.length === 0 ? (
                <div className="empty-state">
                    <p>Aucune commande trouvée</p>
                </div>
            ) : (
                <div className="orders-table-container">
                    <table className="orders-table">
                        <thead>
                            <tr>
                                <th>N°</th>
                                <th>Client</th>
                                <th>Email</th>
                                <th>Téléphone</th>
                                <th>Total</th>
                                <th>Statut</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders.map((order, index) => (
                                <tr key={order.id}>
                                    <td>#{filteredOrders.length - index}</td>
                                    <td className="customer-name">{order.customer_name}</td>
                                    <td>{order.customer_email}</td>
                                    <td>{order.customer_phone}</td>
                                    <td className="total-amount">{Number(order.total_amount).toFixed(2)} DT</td>
                                    <td>
                                        <select 
                                            className={`status-select ${getStatusClass(order.status)}`}
                                            value={order.status}
                                            onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                        >
                                            <option value="pending">En attente</option>
                                            <option value="confirmed">Confirmée</option>
                                            <option value="processing">En cours</option>
                                            <option value="completed">Terminée</option>
                                            <option value="cancelled">Annulée</option>
                                        </select>
                                    </td>
                                    <td>{formatDate(order.created_at)}</td>
                                    <td className="actions">
                                        <button 
                                            className="btn-view"
                                            onClick={() => openOrderDetails(order)}
                                            title="Voir détails"
                                        >
                                            👁️
                                        </button>
                                        <button 
                                            className="btn-delete"
                                            onClick={() => setShowDeleteConfirm(order.id)}
                                            title="Supprimer"
                                        >
                                            🗑️
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Modal Détails Commande */}
            {showModal && selectedOrder && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>📋 Détails de la commande</h2>
                            <button className="btn-close" onClick={() => setShowModal(false)}>✕</button>
                        </div>
                        
                        <div className="modal-body">
                            <div className="order-info-grid">
                                <div className="info-section">
                                    <h3>👤 Client</h3>
                                    <p><strong>Nom:</strong> {selectedOrder.customer_name}</p>
                                    <p><strong>Email:</strong> {selectedOrder.customer_email}</p>
                                    <p><strong>Téléphone:</strong> {selectedOrder.customer_phone}</p>
                                    {selectedOrder.customer_address && (
                                        <p><strong>Adresse:</strong> {selectedOrder.customer_address}</p>
                                    )}
                                </div>
                                
                                <div className="info-section">
                                    <h3>📦 Commande</h3>
                                    <p><strong>Date:</strong> {formatDate(selectedOrder.created_at)}</p>
                                    <p><strong>Total:</strong> {Number(selectedOrder.total_amount).toFixed(2)} DT</p>
                                    <p>
                                        <strong>Statut:</strong> 
                                        <span className={`status-badge ${getStatusClass(selectedOrder.status)}`}>
                                            {getStatusLabel(selectedOrder.status)}
                                        </span>
                                    </p>
                                </div>
                            </div>

                            {selectedOrder.notes && (
                                <div className="notes-section">
                                    <h3>📝 Notes du client</h3>
                                    <p>{selectedOrder.notes}</p>
                                </div>
                            )}

                            {selectedOrder.order_items && selectedOrder.order_items.length > 0 && (
                                <div className="items-section">
                                    <h3>🛒 Articles commandés</h3>
                                    <table className="items-table">
                                        <thead>
                                            <tr>
                                                <th>Produit</th>
                                                <th>Quantité</th>
                                                <th>Prix unitaire</th>
                                                <th>Total</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {selectedOrder.order_items.map((item, idx) => (
                                                <tr key={idx}>
                                                    <td>{item.products?.name || 'Produit'}</td>
                                                    <td>{item.quantity}</td>
                                                    <td>{Number(item.price).toFixed(2)} DT</td>
                                                    <td>{(item.quantity * Number(item.price)).toFixed(2)} DT</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            <div className="status-update-section">
                                <h3>🔄 Modifier le statut</h3>
                                <select 
                                    className={`status-select-large ${getStatusClass(selectedOrder.status)}`}
                                    value={selectedOrder.status}
                                    onChange={(e) => handleStatusChange(selectedOrder.id, e.target.value)}
                                >
                                    <option value="pending">En attente</option>
                                    <option value="confirmed">Confirmée</option>
                                    <option value="processing">En cours</option>
                                    <option value="completed">Terminée</option>
                                    <option value="cancelled">Annulée</option>
                                </select>
                            </div>
                        </div>

                        <div className="modal-footer">
                            <button 
                                className="btn-delete-large"
                                onClick={() => setShowDeleteConfirm(selectedOrder.id)}
                            >
                                🗑️ Supprimer cette commande
                            </button>
                            <button className="btn-close-modal" onClick={() => setShowModal(false)}>
                                Fermer
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Confirmation Suppression */}
            {showDeleteConfirm && (
                <div className="modal-overlay" onClick={() => setShowDeleteConfirm(null)}>
                    <div className="confirm-modal" onClick={(e) => e.stopPropagation()}>
                        <h3>⚠️ Confirmer la suppression</h3>
                        <p>Êtes-vous sûr de vouloir supprimer cette commande ?</p>
                        <p>Cette action est irréversible.</p>
                        <div className="confirm-actions">
                            <button 
                                className="btn-cancel"
                                onClick={() => setShowDeleteConfirm(null)}
                            >
                                Annuler
                            </button>
                            <button 
                                className="btn-confirm-delete"
                                onClick={() => handleDelete(showDeleteConfirm)}
                            >
                                Supprimer
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminOrders;