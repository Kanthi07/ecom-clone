
import React from "react";
import "./NonVeg.css";

const products = [
  { id: 1, name: "Chicken Curry Cut", quantity: "500 g", price: 145, oldPrice: 170, emoji: "🍗", tag: "Bestseller" },
  { id: 2, name: "Chicken Breast", quantity: "500 g", price: 180, oldPrice: 210, emoji: "🍗", tag: "Fresh" },
  { id: 3, name: "Chicken Drumsticks", quantity: "500 g", price: 160, oldPrice: 190, emoji: "🍗", tag: "Popular" },
  { id: 4, name: "Chicken Wings", quantity: "500 g", price: 130, oldPrice: 155, emoji: "🍖", tag: "Fresh" },
  { id: 5, name: "Boneless Chicken", quantity: "500 g", price: 190, oldPrice: 220, emoji: "🥩", tag: "Bestseller" },
  { id: 6, name: "Mutton Curry Cut", quantity: "500 g", price: 380, oldPrice: 420, emoji: "🍖", tag: "Fresh" },
  { id: 7, name: "Fresh Fish", quantity: "500 g", price: 160, oldPrice: 190, emoji: "🐟", tag: "Fresh" },
  { id: 8, name: "Prawns", quantity: "250 g", price: 180, oldPrice: 210, emoji: "🦐", tag: "Popular" },
  { id: 9, name: "Chicken Keema", quantity: "500 g", price: 175, oldPrice: 200, emoji: "🥩", tag: "Fresh" },
  { id: 10, name: "Whole Chicken", quantity: "1 kg", price: 220, oldPrice: 250, emoji: "🍗", tag: "Bestseller" },
  { id: 11, name: "Eggs", quantity: "6 pcs", price: 42, oldPrice: 48, emoji: "🥚", tag: "Popular" },
  { id: 12, name: "Fish Fillet", quantity: "250 g", price: 140, oldPrice: 165, emoji: "🐟", tag: "Fresh" },
];

function NonVeg() {
  return (
    <div className="nonveg-page">

      {/* Banner */}
      <section className="nonveg-banner">
        <div>
          <p className="nonveg-subtitle">FRESHNESS YOU CAN TRUST</p>
          <h1>Fresh Meat & Seafood 🍗</h1>
          <p>Quality meat, poultry and seafood delivered to your doorstep.</p>
        </div>
        <div className="nonveg-banner-image">🍗🐟🥚</div>
      </section>

      {/* Search */}
      <div className="nonveg-search">
        <input
          type="text"
          placeholder="Search chicken, fish, mutton, eggs..."
        />
        <button>🔍</button>
      </div>

      {/* Categories */}
      <div className="nonveg-categories">
        <button className="active">All</button>
        <button>Chicken</button>
        <button>Mutton</button>
        <button>Fish & Seafood</button>
        <button>Eggs</button>
      </div>

      {/* Heading */}
      <div className="nonveg-heading">
        <h2>Fresh Non-Veg Products</h2>
        <span>12 products</span>
      </div>

      {/* Products */}
      <div className="nonveg-grid">
        {products.map((product) => (
          <div className="nonveg-card" key={product.id}>

            <div className="nonveg-image">
              <span className="nonveg-tag">{product.tag}</span>
              <span className="nonveg-emoji">{product.emoji}</span>
              <span className="nonveg-delivery">20 min</span>
            </div>

            <div className="nonveg-info">
              <h3>{product.name}</h3>
              <p>{product.quantity}</p>

              <div className="nonveg-bottom">
                <div>
                  <strong>₹{product.price}</strong>
                  <del>₹{product.oldPrice}</del>
                </div>
                <button>ADD</button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default NonVeg;
