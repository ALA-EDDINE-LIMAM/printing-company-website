import React from 'react';

interface ProductCardProps {
    image: string;
    title: string;
    description: string;
    price: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ image, title, description, price }) => {
    return (
        <div className="product-card">
            <img src={image} alt={title} className="product-image" />
            <h3 className="product-title">{title}</h3>
            <p className="product-description">{description}</p>
            <p className="product-price">{price}</p>
            <button className="product-button">Add to Cart</button>
        </div>
    );
};

export default ProductCard;