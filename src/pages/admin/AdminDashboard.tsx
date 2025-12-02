import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getOrders, getMessages, getDashboardStats } from '../../services/api';
import './AdminDashboard.css';

interface Order {
    id: string;
    customer_name: string;
    total_amount: number;
    status: string;
    created_at: string;
}

interface Message {
    id: string;
    name: string;
    subject: string;
    is_read: boolean;
    created_at: string;
}

interface Stats {
    totalOrders: number;
    pendingOrders: number;
    totalProducts: number;
    unreadMessages: number;
    totalRevenue: number;
}

const AdminDashboard: React.FC = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [messages, setMessages] = useState<Message[]>([]);
    const [stats, setStats] = useState<Stats>({
        totalOrders: 0,
        pendingOrders: 0,
        totalProducts: 0,
        unreadMessages: 0,
        totalRevenue: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            const [ordersData, messagesData, statsData] = await Promise.all([
                getOrders(),
                getMessages(),
                getDashboardStats()
            ]);

            setOrders(ordersData || []);
            setMessages(messagesData || []);
            setStats(statsData);
        } catch (error) {
            console.error('Erreur chargement dashboard:', error);
        } finally {
            setLoading(false);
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
            year: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="admin-dashboard">
                <div className="loading">Chargement...</div>
            </div>
        );
    }

    return (
        <div className="admin-dashboard">
            <h1>📊 Tableau de bord</h1>

            {/* Stats Cards */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon">📦</div>
                    <div className="stat-info">
                        <h3>{stats.totalOrders}</h3>
                        <p>Commandes</p>
                    </div>
                    {stats.pendingOrders > 0 && (
                        <span className="stat-badge">{stats.pendingOrders} en attente</span>
                    )}
                </div>

                <div className="stat-card">
                    <div className="stat-icon">🛍️</div>
                    <div className="stat-info">
                        <h3>{stats.totalProducts}</h3>
                        <p>Produits</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon">💰</div>
                    <div className="stat-info">
                        <h3>{stats.totalRevenue.toFixed(2)} DT</h3>
                        <p>Revenus</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon">✉️</div>
                    <div className="stat-info">
                        <h3>{messages.length}</h3>
                        <p>Messages</p>
                    </div>
                    {stats.unreadMessages > 0 && (
                        <span className="stat-badge">{stats.unreadMessages} non lus</span>
                    )}
                </div>
            </div>

            {/* Recent Orders & Messages */}
            <div className="dashboard-grid">
                <div className="dashboard-section">
                    <div className="section-header">
                        <h2>📦 Commandes récentes</h2>
                        <Link to="/admin/orders" className="view-all">Voir tout →</Link>
                    </div>
                    
                    {orders.length === 0 ? (
                        <p className="empty-text">Aucune commande</p>
                    ) : (
                        <div className="table-container">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Client</th>
                                        <th>Total</th>
                                        <th>Statut</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.slice(0, 5).map((order, index) => (
                                        <tr key={order.id}>
                                            <td>#{index + 1}</td>
                                            <td>{order.customer_name}</td>
                                            <td>{Number(order.total_amount).toFixed(2)} DT</td>
                                            <td>
                                                <span className={`status-badge ${getStatusClass(order.status)}`}>
                                                    {getStatusLabel(order.status)}
                                                </span>
                                            </td>
                                            <td>{formatDate(order.created_at)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                <div className="dashboard-section">
                    <div className="section-header">
                        <h2>✉️ Messages non lus</h2>
                        <Link to="/admin/messages" className="view-all">Voir tout →</Link>
                    </div>
                    
                    {messages.length === 0 ? (
                        <p className="empty-text">Aucun message</p>
                    ) : (
                        <div className="messages-list">
                            {messages.filter(m => !m.is_read).slice(0, 5).map(msg => (
                                <div key={msg.id} className="message-item unread">
                                    <div className="message-info">
                                        <strong>{msg.name}</strong>
                                        <p>{msg.subject || 'Demande de devis'}</p>
                                    </div>
                                    <span className="message-date">{formatDate(msg.created_at)}</span>
                                </div>
                            ))}
                            {messages.filter(m => !m.is_read).length === 0 && (
                                <p className="empty-text">Aucun message non lu</p>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;