import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';
import './AdminLogin.css';

const AdminLogin: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAdmin();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const success = await login(username, password);
        if (success) {
            navigate('/admin');
        } else {
            setError('Nom d\'utilisateur ou mot de passe incorrect');
        }
    };

    return (
        <div className="admin-login">
            <div className="login-container">
                <div className="login-header">
                    <img src="/logo.png" alt="La Sirène" className="login-logo" />
                    <h2>Administration</h2>
                </div>
                
                <form onSubmit={handleSubmit} className="login-form">
                    {error && <div className="error-message">{error}</div>}
                    
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="admin@imprimtn.com"
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label>Mot de passe</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                    </div>
                    
                    <button type="submit" className="btn-login">
                        Se connecter
                    </button>
                </form>
                
                <div className="login-footer">
                    <p>Pas encore de compte ? <Link to="/admin/register">S'inscrire</Link></p>
                    <Link to="/" className="back-link">← Retour au site</Link>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;