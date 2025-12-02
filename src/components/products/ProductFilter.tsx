import React from 'react';

const ProductFilter: React.FC = () => {
    return (
        <div>
            <h2>Filter Products</h2>
            <form>
                <label htmlFor="type">Product Type:</label>
                <select id="type" name="type">
                    <option value="all">All</option>
                    <option value="business-cards">Business Cards</option>
                    <option value="brochures">Brochures</option>
                    <option value="flyers">Flyers</option>
                    <option value="posters">Posters</option>
                </select>
                <button type="submit">Filter</button>
            </form>
        </div>
    );
};

export default ProductFilter;