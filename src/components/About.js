import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  const values = [
    {
      icon: "🌱",
      title: "Ethically Sourced",
      desc: "We partner directly with small-farm cooperatives to ensure fair wages and sustainable harvesting."
    },
    {
      icon: "🔥",
      title: "Small-Batch Roasted",
      desc: "Our master roasters craft small batches weekly to guarantee peak freshness and distinct flavor profiles."
    },
    {
      icon: "🤝",
      title: "Community First",
      desc: "Our shop is built as a welcoming gathering space for locals, remote workers, and coffee lovers alike."
    }
  ];

  return (
    <div className="content-container">
      <div className="about-hero page-card" style={{ textAlign: "center", padding: "40px 20px", marginBottom: "30px" }}>
        <h1 style={{ color: "var(--primary-color)", marginBottom: "10px" }}>About The Daily Coffee Brew</h1>
        <p style={{ color: "var(--text-muted)", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto" }}>
          Crafting exceptional coffee and creating warm, meaningful community spaces since 2021.
        </p>
      </div>

      <div className="page-card" style={{ marginBottom: "30px" }}>
        <div className="about-story-grid">
          <div className="about-text">
            <h2 style={{ color: "var(--primary-color)", marginBottom: "15px" }}>Our Story</h2>
            <p style={{ marginBottom: "15px", lineHeight: "1.6" }}>
              What started as a simple passion for handcrafted espresso transformed into <strong>The Daily Coffee Brew</strong>. 
              We believe that a great day begins with an uncompromised cup of coffee made from the finest organic beans sourced locally.
            </p>
            <p style={{ lineHeight: "1.6" }}>
              Every morning, our baristas calibrate our grinders, steam fresh local milk, and bake golden pastries from scratch. 
              Whether you are grabbing a quick morning Cold Brew or settling in with an Avocado Toast, we strive to make every visit memorable.
            </p>
          </div>
        </div>
      </div>

      <h2 style={{ textAlign: "center", marginBottom: "20px", color: "var(--primary-color)" }}>
        What We Stand For
      </h2>
      <div className="menu-grid" style={{ marginBottom: "40px" }}>
        {values.map((val, index) => (
          <div key={index} className="page-card" style={{ textAlign: "center", padding: "30px 20px" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "10px" }}>{val.icon}</div>
            <h3 style={{ marginBottom: "10px" }}>{val.title}</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.5" }}>
              {val.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="page-card" style={{ textAlign: "center", backgroundColor: "#fdf8f3", border: "1px solid #e8d8c8", padding: "35px 20px" }}>
        <h2 style={{ color: "var(--primary-color)", marginBottom: "10px" }}>Taste the Difference</h2>
        <p style={{ color: "var(--text-muted)", marginBottom: "20px" }}>
          Explore our menu of specialty lattes, cold brews, and fresh bakery items.
        </p>
        <Link to="/menu" className="btn-primary" style={{ display: "inline-block", textDecoration: "none" }}>
          View Full Menu
        </Link>
      </div>
    </div>
  );
}