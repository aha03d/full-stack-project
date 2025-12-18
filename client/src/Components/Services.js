import React from "react";
import "./Banner.css";
import { FaShoppingCart, FaShippingFast, FaHeadset, FaUndoAlt } from "react-icons/fa";
import { GiSeedling } from "react-icons/gi";
import { MdDashboardCustomize } from "react-icons/md";


const services = [
  {
    icon: <FaShoppingCart className="service-icon" data-testid="icon1"/>,
    title: "Easy For Shopping",
  },
  {
    icon: <FaShippingFast className="service-icon" data-testid="icon2"/>,
    title: "Fast & Free Shipping",
  },
  {
   
    icon: <GiSeedling className="service-icon" data-testid="icon3"/>,
    title: "Plant Arrives Safely",
  },
  {
    icon: <MdDashboardCustomize className="service-icon" data-testid="icon4"/>,
    title: "Clean And Easy Interface",
  },
];

export default function ServicesSection() {
  return (
    <section className="services-section">
      <div className="section-header">
        <h2>Our Services</h2>
        <p>
          Discover our range of services to make your plants shopping smooth and enjoyable.
        </p>
      </div>

      <div className="services-container">
        {services.map((service, idx) => (
          <div className="service-box" key={idx}>
            {service.icon}
            <p className="service-title">{service.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}