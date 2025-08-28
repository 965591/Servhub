import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const pest = [
  { 
    id: "1",
    title: "Pest control (includes utensil removal)", 
    star: "★", 
    review: "4.79 (115K reviews)", 
    price: "₹1,098", 
    feature1: "Treatment will be completed in 2 visits with 2 weeks of gap",
    feature2: "We'll remove utensils before the service begins" 
  },
  { 
    id: "2",
    title: "Termite control", 
    star: "★", 
    review: "4.65 (80K reviews)", 
    price: "₹2,499", 
    feature1: "Chemical treatment across the entire affected area",
    feature2: "Safe for kids & pets after drying" 
  }
];

const ServiceCard = () => {
  const { id } = useParams(); // grab id from URL
  const [product5, setProduct5] = useState(null);

  useEffect(() => {
    if (id) {
      const product = pest.find((item) => item.id === id);
      setProduct5(product || null);
    }
  }, [id]);

  if (!product5) {
    return <h2 className="text-center">Service not found</h2>;
  }

  return (
    <div className="card">
      <div className="card-content">
        {/* Left Side */}
        <div className="card-left">
          <h2 className="card-title">{product5.title}</h2>

          <div className="rating">
            <span className="star"> {product5.star} </span>
            <span>{product5.review}</span>
          </div>

          <p className="price">
            Starts at <span>{product5.price}</span>
          </p>

          <ul className="features">
            <li>{product5.feature1}</li>
            <li>{product5.feature2}</li>
          </ul>
        </div>

        {/* Right Side */}
        <div className="card-right">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1063/1063376.png"
            alt="Pest Control"
            className="card-image"
          />
          <button className="add-btn">Add</button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
