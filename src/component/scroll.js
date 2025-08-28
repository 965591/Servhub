import React from 'react';
import '../ApplianceService.css'; // Styling in a separate CSS file

const services = [
  { name: "AC", image: "./asset/ac.jpg" },
  { name: "Washing Machine Repair", image: "./asset/washing.jpg" },
  { name: "Chimney", image: "./asset/chimney.jpg" },
  { name: "Water Purifier", image: "./asset/water.jpg" },
  { name: "Television", image: "./asset/tv.jpg" },
  { name: "Geyser", image: "./asset/gyser.jpg" },
  { name: "Refrigerator", image: "./asset/fridge.jpg" },
  { name: "Microwave Oven", image: "./asset/oven.jpg" },
  { name: "Dishwasher", image: "./asset/dishwasher.jpg" },
];

const ApplianceService = () => {
  return (
    <div className="appliance-wrapper">
      <div className="header">
        <h2>Appliance repair & service</h2>
        <a href="#">See all</a>
      </div>
          <div className="service-list">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <img src={service.image} alt={service.name} />
            <p>{service.name}</p>
          </div>
        ))}
        <div className="arrow">→</div>
      </div>
    </div>
  
  );
};

export default ApplianceService;
