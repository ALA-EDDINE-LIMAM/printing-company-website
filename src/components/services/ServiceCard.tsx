import React from 'react';

interface ServiceCardProps {
    title: string;
    description: string;
    imageUrl: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, imageUrl }) => {
    return (
        <div className="card service-card">
            <img src={imageUrl} alt={title} className="service-image" />
            <div className="service-content">
                <h3>{title}</h3>
                <p>{description}</p>
                <button className="btn btn-primary">Demander un devis</button>
            </div>
        </div>
    );
};

export default ServiceCard;