import React from 'react';
import ServiceCard from './ServiceCard';

const services = [
    {
        id: 1,
        title: 'Digital Printing',
        description: 'High-quality digital printing services for all your needs.',
        imageUrl: '/images/digital-printing.jpg'
    },
    {
        id: 2,
        title: 'Offset Printing',
        description: 'Cost-effective offset printing for large volume orders.',
        imageUrl: '/images/offset-printing.jpg'
    },
    {
        id: 3,
        title: 'Large Format Printing',
        description: 'Vibrant large format prints for banners and posters.',
        imageUrl: '/images/large-format.jpg'
    },
    {
        id: 4,
        title: 'Custom Packaging',
        description: 'Tailored packaging solutions to enhance your brand.',
        imageUrl: '/images/packaging.jpg'
    }
];

const ServiceList: React.FC = () => {
    return (
        <div className="service-list">
            {services.map(service => (
                <ServiceCard 
                    key={service.id} 
                    title={service.title} 
                    description={service.description} 
                    imageUrl={service.imageUrl} 
                />
            ))}
        </div>
    );
};

export default ServiceList;