import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';
import './AdminLayout.css';

const AdminLayout: React.FC = () => {
    const { logout, orders } = useAdmin();
    const navigate = useNavigate();

    const pendingOrders = orders.filter((o) => o.status === 'pending').length;

    const handleLogout = () => {
        logout();
        navigate('/admin/login');
    };

    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <h2>🧜‍♀️ Admin</h2>
                <nav>
                    <NavLink to="/admin" end>Dashboard</NavLink>
                    <NavLink to="/admin/orders">
                        Commandes {pendingOrders > 0 && <span className="badge">{pendingOrders}</span>}
                    </NavLink>
                    <NavLink to="/admin/products">Produits</NavLink>
                </nav>
                <button onClick={handleLogout} className="logout-btn">
                    Déconnexion
                </button>
            </aside>
            <main className="admin-content">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;