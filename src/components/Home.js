import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const featuredItems = [
    {
      id: 1,
      name: "Caramel Latte",
      price: "$2.50",
      desc: "Smooth espresso paired with warm steamed milk and sweet caramel syrup.",
      image: "/images/caramel_latte.jpg"
    },
    {
      id: 2,
      name: "Cold Brew",
      price: "$2.50",
      desc: "Slow-steeped for 18 hours to deliver a rich, low-acid, refreshing sip.",
      image: "/images/cold_brew.jpg"
    },
    {
      id: 3,
      name: "Butter Croissant",
      price: "$1.75",
      desc: "Golden, flaky, multi-layered pastry baked fresh every single morning.",
      image: "/images/butter_croissant.jpg"
    }
  ];

  return (
    <div className="home-wrapper">
      <section className="hero">
        <div className="hero-overlay">
          <h1>Fuel Your Mind & Soul</h1>
          <p>
            Handcrafted specialty coffees and quiet co-working spaces designed
            for students and creators.
          </p>
          <div className="hero-buttons">
            <Link to="/menu" className="btn-primary-custom">
              Explore Menu
            </Link>
            <Link to="/signup" className="btn-secondary-custom">
              Join Rewards
            </Link>
          </div>
        </div>
      </section>

      <div className="content-container">
        <section className="features-section">
          <div className="feature-card">
            <div className="feature-icon">☕</div>
            <h3>Ethically Sourced</h3>
            <p>
              We partner with single-origin coffee farms to bring you high-grade
              specialty beans.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💻</div>
            <h3>Co-Working Ready</h3>
            <p>
              High-speed Wi-Fi, plenty of power outlets, and peaceful seating
              for focus hours.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🥐</div>
            <h3>Freshly Baked</h3>
            <p>
              Daily artisan pastries made on-site to complement your favorite
              warm or iced beverage.
            </p>
          </div>
        </section>

        <section className="featured-section">
          <h2>Customer Favorites</h2>
          <div className="menu-grid">
            {featuredItems.map((item) => (
              <div key={item.id} className="menu-card">
                <img
                  src={process.env.PUBLIC_URL + item.image}
                  alt={item.name}
                  className="menu-card-img"
                />
                <div className="menu-card-content">
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                  </div>
                  <span className="price">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}