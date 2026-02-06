import React from "react";
import "./Testimonials.css";
import profile1 from "../assets/profile1.png"; // Replace with actual image paths
import profile2 from "../assets/profile2.png";
import profile3 from "../assets/profile3.png";
import profile4 from "../assets/profile4.png";
import profile5 from "../assets/profile5.png";
import profile6 from "../assets/profile6.png";

const testimonials = [
  {
    name: "John Doe",
    image: profile1, // Imported image
    rating: 5,
    description:
      "This is an amazing product! It exceeded my expectations and I will definitely recommend it to others.",
  },
  {
    name: "Jane Smith",
    image: profile2, // Imported image
    rating: 4,
    description:
      "Great experience. The quality is top-notch, and customer service was excellent.",
  },
  {
    name: "Alex Johnson",
    image:profile3, // Imported image
    rating: 3,
    description: "Good product, but could use some improvements in the user interface.",
  },
  {
    name: "Emily Davis",
    image: profile4, // Imported image
    rating: 5,
    description: "Absolutely love it! Will definitely buy again.",
  },
  {
    name: "Michael Brown",
    image: profile5, // Imported image
    rating: 4,
    description: "Very satisfied with the quality. Great value for money.",
  },
  {
    name: "Sarah Wilson",
    image: profile6, // Imported image
    rating: 5,
    description: "Fantastic! Everything about this product is perfect.",
  },
];

const Testimonials = () => {
  return (
    <div className="testimonials-container">
      <h2>Client Testimonials</h2>
      <div className="testimonial-cards">
        {testimonials.map((testimonial, index) => (
          <div className="testimonial-card" key={index}>
            <div className="testimonial-image">
              <img src={testimonial.image} alt={testimonial.name} />
            </div>
            <div className="testimonial-content">
              <h3>{testimonial.name}</h3>
              <div className="stars">
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i} className={i < testimonial.rating ? "filled" : ""}>
                    ★
                  </span>
                ))}
              </div>
              <p>{testimonial.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
