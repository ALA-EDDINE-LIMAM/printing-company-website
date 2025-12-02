import React from 'react';
import './Logo.css';
import logoImg from '../../images/logo.png';

interface LogoProps {
    size?: 'small' | 'medium' | 'large';
    className?: string;
    showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ size = 'medium', className = '', showText = true }) => {
    const sizes = {
        small: { height: 45, fontSize: '0.9rem' },
        medium: { height: 60, fontSize: '1.1rem' },
        large: { height: 80, fontSize: '1.4rem' }
    };

    const { height, fontSize } = sizes[size];

    return (
        <div className={`logo-container ${className}`}>
            <img 
                src={logoImg}
                alt="La Sirène"
                className="logo-image"
                style={{ height, width: 'auto' }}
            />
            {showText && (
                <div className="logo-text" style={{ fontSize }}>
                    <span className="logo-title">La Sirène</span>
                    <span className="logo-subtitle">Imprimerie & Design</span>
                </div>
            )}
        </div>
    );
};

export default Logo;