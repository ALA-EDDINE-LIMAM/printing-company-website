import React, { useState, useEffect } from 'react';

interface SecureFormProps {
    children: React.ReactNode;
    onSubmit: (data: any) => void;
    honeypotFieldName?: string;
}

const SecureForm: React.FC<SecureFormProps> = ({ 
    children, 
    onSubmit, 
    honeypotFieldName = 'website' 
}) => {
    const [formLoadTime] = useState(Date.now());
    const [isHuman, setIsHuman] = useState(false);

    useEffect(() => {
        // Marquer comme humain après une interaction
        const handleInteraction = () => setIsHuman(true);
        
        document.addEventListener('mousemove', handleInteraction, { once: true });
        document.addEventListener('keydown', handleInteraction, { once: true });
        document.addEventListener('touchstart', handleInteraction, { once: true });

        return () => {
            document.removeEventListener('mousemove', handleInteraction);
            document.removeEventListener('keydown', handleInteraction);
            document.removeEventListener('touchstart', handleInteraction);
        };
    }, []);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        const formData = new FormData(e.currentTarget);
        const data: any = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });

        // Vérification Anti-Spam
        const honeypotValue = data[honeypotFieldName];
        const submissionTime = Date.now() - formLoadTime;
        
        // 1. Vérifier le honeypot (doit être vide)
        if (honeypotValue) {
            console.warn('Spam détecté: honeypot rempli');
            return;
        }

        // 2. Vérifier le temps de soumission (minimum 3 secondes)
        if (submissionTime < 3000) {
            alert('Veuillez prendre le temps de remplir le formulaire.');
            return;
        }

        // 3. Vérifier l'interaction humaine
        if (!isHuman) {
            console.warn('Spam détecté: pas d\'interaction humaine');
            return;
        }

        // Supprimer le champ honeypot avant de soumettre
        delete data[honeypotFieldName];
        
        onSubmit(data);
    };

    return (
        <form onSubmit={handleSubmit}>
            {/* Honeypot field - invisible pour les humains */}
            <div style={{ 
                position: 'absolute', 
                left: '-9999px',
                opacity: 0,
                height: 0,
                overflow: 'hidden'
            }}>
                <label htmlFor={honeypotFieldName}>
                    Ne pas remplir ce champ
                </label>
                <input 
                    type="text" 
                    id={honeypotFieldName}
                    name={honeypotFieldName}
                    tabIndex={-1}
                    autoComplete="off"
                />
            </div>
            {children}
        </form>
    );
};

export default SecureForm;