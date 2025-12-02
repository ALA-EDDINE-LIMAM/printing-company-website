import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';
import './AdminRegister.css';

const AdminRegister: React.FC = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const { register } = useAdmin();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (password !== confirmPassword) {
            setError('Les mots de passe ne correspondent pas');
            return;
        }

        if (password.length < 6) {
            setError('Le mot de passe doit contenir au moins 6 caractères');
            return;
        }

        const success = await register(username, email, password);

        if (success) {
            setSuccess('Compte créé avec succès ! Redirection...');
            setTimeout(() => {
                navigate('/admin');
            }, 2000);
        } else {
            setError('Erreur lors de la création du compte');
        }
    };

    return (
        <div className="admin-register">
            <div className="register-container">
                <div className="register-header">
                    <h1>🖨️ ImprimTN</h1>
                    <h2>Créer un compte admin</h2>
                </div>
                
                <form onSubmit={handleSubmit} className="register-form">
                    {error && <div className="error-message">{error}</div>}
                    {success && <div className="success-message">{success}</div>}
                    
                    <div className="form-group">
                        <label>Nom d'utilisateur</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Admin"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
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

                    <div className="form-group">
                        <label>Confirmer le mot de passe</label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                    </div>
                    
                    <button type="submit" className="btn-register">
                        Créer le compte
                    </button>
                </form>
                
                <div className="register-footer">
                    <p>Déjà un compte ? <Link to="/admin/login">Se connecter</Link></p>
                    <Link to="/" className="back-link">← Retour au site</Link>
                </div>
            </div>
        </div>
    );
};

export default AdminRegister;