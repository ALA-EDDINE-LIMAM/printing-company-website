import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
    return (
        <main className="not-found-page">
            <div className="not-found-content">
                <h1>404</h1>
                <h2>Page Non Trouvée</h2>
                <p>Désolé, la page que vous recherchez n'existe pas.</p>
                <Link to="/" className="btn btn-primary">Retour à l'accueil</Link>
            </div>
        </main>
    );
};

export default NotFound;