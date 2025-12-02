import React from 'react';
import ProductCard from './ProductCard';

interface Product {
    id: number;
    name: string;
    image: string;
    description: string;
    price?: number;
}

interface ProductGridProps {
    products: Product[];
}

const ProductGrid: React.FC<ProductGridProps> = ({ products }) => {
    return (
        <div className="product-grid">
            {products.map(product => (
                <ProductCard 
                    key={product.id}
                    title={product.name}
                    image={product.image}
                    description={product.description}
                    price={String(product.price || 0)}
                />
            ))}
        </div>
    );
};

export default ProductGrid;