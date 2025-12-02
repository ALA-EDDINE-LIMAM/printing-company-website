import React from 'react';

const testimonials = [
    {
        name: "John Doe",
        feedback: "The printing service was exceptional! Highly recommend.",
        rating: 5
    },
    {
        name: "Jane Smith",
        feedback: "Great quality and fast turnaround time.",
        rating: 4
    },
    {
        name: "Alice Johnson",
        feedback: "Very satisfied with the customer service and the final product.",
        rating: 5
    }
];

const Testimonials: React.FC = () => {
    return (
        <section className="testimonials">
            <h2>What Our Customers Say</h2>
            <div className="testimonial-list">
                {testimonials.map((testimonial, index) => (
                    <div key={index} className="testimonial-card">
                        <h3>{testimonial.name}</h3>
                        <p>{testimonial.feedback}</p>
                        <p>Rating: {testimonial.rating} stars</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;