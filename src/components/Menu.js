import React from "react";
import { useCart } from '../context/CartContext';

export default function Menu() {
  const { addToCart } = useCart();

  const categories = [
    {
      title: "Hot Coffees",
      items: [
        { 
          id: 1, 
          name: "Espresso", 
          price: 2.50, 
          desc: "Rich and bold single-shot espresso brewed from specialty beans.",
          image: "/images/espresso.jpg"
        },
        { 
          id: 2, 
          name: "Americano", 
          price: 3.00, 
          desc: "Espresso shots topped with hot water for a smooth black coffee.",
          image: "/images/americano.jpg"
        },
        { 
          id: 3, 
          name: "Cappuccino", 
          price: 3.00, 
          desc: "Equal parts espresso, steamed milk, and rich milk foam.",
          image: "/images/cappuccino.jpg"
        },
        { 
          id: 4, 
          name: "Caramel Latte", 
          price: 2.50, 
          desc: "Smooth espresso with steamed milk and sweet caramel syrup.",
          image: "/images/caramel_latte.jpg"
        },
        { 
          id: 5, 
          name: "Mocha Latte", 
          price: 3.00, 
          desc: "Espresso combined with dark chocolate sauce and steamed milk.",
          image: "/images/mocha.jpg"
        },
      ],
    },
    {
      title: "Iced Drinks",
      items: [
        { 
          id: 6, 
          name: "Cold Brew", 
          price: 2.50, 
          desc: "Steeped for 18 hours for a smooth, low-acid coffee flavor.",
          image: "/images/cold_brew.jpg"
        },
        { 
          id: 7, 
          name: "Iced Vanilla Latte", 
          price: 2.50, 
          desc: "Espresso, cold milk, and vanilla syrup poured over ice.",
          image: "/images/vanilla_latte.jpg"
        },
        { 
          id: 8, 
          name: "Strawberry Matcha", 
          price: 3.00, 
          desc: "Strawberry puree topped with high-quality matcha whisked with oat milk over ice.",
          image: "/images/strawberry_matcha.jpg"
        },
      ],
    },
    {
      title: "Bakery & Bites",
      items: [
        { 
          id: 9, 
          name: "Butter Croissant", 
          price: 1.75, 
          desc: "Flaky, golden, and freshly baked every morning.",
          image: "/images/butter_croissant.jpg"
        },
        { 
          id: 10, 
          name: "Blueberry Muffin", 
          price: 1.25, 
          desc: "Packed with organic blueberries and a streusel topping.",
          image: "/images/muffin.jpg"
        },
        { 
          id: 11, 
          name: "Avocado Toast", 
          price: 2.50, 
          desc: "Sourdough toast topped with mashed avocado and red pepper flakes.",
          image: "/images/avocado_toast.jpg"
        },
      ],
    },
  ];

  return (
    <div className="content-container">
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>Our Full Menu</h1>
      
      {categories.map((cat, idx) => (
        <div key={idx} style={{ marginBottom: "40px" }}>
          <h2 style={{ borderBottom: "2px solid #c8963e", paddingBottom: "8px" }}>
            {cat.title}
          </h2>
          <div className="menu-grid">
            {cat.items.map((item) => (
              <div key={item.id} className="menu-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <img src={item.image} alt={item.name} className="menu-card-img" />
                  <div className="menu-card-content">
                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                    <span className="price">${item.price.toFixed(2)}</span>
                  </div>
                </div>

                {/* Connected to Cart Context */}
                <button 
                  className="btn-primary" 
                  onClick={() => addToCart(item)}
                  style={{ marginTop: '15px', width: '100%' }}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}