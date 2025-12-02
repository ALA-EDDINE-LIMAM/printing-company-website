import React from 'react';

const Hero: React.FC = () => {
    return (
        <div className="hero">
            <img src="/path/to/hero-image.jpg" alt="Hero" className="hero-image" />
            <div className="hero-content">
                <h1>Your Printing Solutions</h1>
                <p>High-quality prints for all your needs.</p>
                <button className="hero-button">Get Started</button>
            </div>
        </div>
    );
};

export default Hero;