import React, { useState } from 'react';

const QuoteCalculator: React.FC = () => {
    const [quantity, setQuantity] = useState<number>(1);
    const [pricePerUnit, setPricePerUnit] = useState<number>(10); // Example price
    const [totalCost, setTotalCost] = useState<number>(pricePerUnit);

    const calculateTotal = () => {
        setTotalCost(quantity * pricePerUnit);
    };

    return (
        <div>
            <h2>Quote Calculator</h2>
            <div>
                <label>
                    Quantity:
                    <input
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        min="1"
                    />
                </label>
            </div>
            <div>
                <label>
                    Price per Unit:
                    <input
                        type="number"
                        value={pricePerUnit}
                        onChange={(e) => setPricePerUnit(Number(e.target.value))}
                        min="0"
                    />
                </label>
            </div>
            <button onClick={calculateTotal}>Calculate</button>
            <h3>Total Cost: ${totalCost}</h3>
        </div>
    );
};

export default QuoteCalculator;