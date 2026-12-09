
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import "./Veg.css";

const vegetables = [
  { id: 1, name: "Tomato", quantity: "500 g", price: 25, oldPrice: 30, emoji: "🍅" },
  { id: 2, name: "Potato", quantity: "1 kg", price: 35, oldPrice: 40, emoji: "🥔" },
  { id: 3, name: "Onion", quantity: "1 kg", price: 45, oldPrice: 55, emoji: "🧅" },
  { id: 4, name: "Carrot", quantity: "500 g", price: 40, oldPrice: 50, emoji: "🥕" },
  { id: 5, name: "Broccoli", quantity: "1 pc", price: 60, oldPrice: 75, emoji: "🥦" },
  { id: 6, name: "Capsicum", quantity: "500 g", price: 35, oldPrice: 45, emoji: "🫑" },
  { id: 7, name: "Cucumber", quantity: "500 g", price: 20, oldPrice: 25, emoji: "🥒" },
  { id: 8, name: "Brinjal", quantity: "500 g", price: 30, oldPrice: 40, emoji: "🍆" },
  { id: 9, name: "Green Chilli", quantity: "100 g", price: 15, oldPrice: 20, emoji: "🌶️" },
  { id: 10, name: "Cauliflower", quantity: "1 pc", price: 35, oldPrice: 45, emoji: "🥬" },
  { id: 11, name: "Pumpkin", quantity: "500 g", price: 25, oldPrice: 30, emoji: "🎃" },
  { id: 12, name: "Lemon", quantity: "4 pcs", price: 20, oldPrice: 25, emoji: "🍋" },
];

function Veg() {
  let dispatch = useDispatch();
  return (
    <div className="veg-page">

      {/* Page Heading */}
      <div className="veg-heading">
        <div>
          <p className="veg-subtitle">FRESH EVERY DAY</p>
          <h1>Vegetables 🥦</h1>
          <p>Fresh vegetables delivered to your doorstep.</p>
        </div>
        <div className="veg-heading-image">🥕🥬🍅</div>
      </div>

      {/* Search */}
      <div className="veg-search">
        <input type="text" placeholder="Search vegetables..." />
        <button>🔍</button>
      </div>

      {/* Filters */}
      <div className="veg-filters">
        <button className="active">All</button>
        <button>Leafy Vegetables</button>
        <button>Root Vegetables</button>
        <button>Fresh Vegetables</button>
      </div>

      {/* Product Section */}
      <div className="veg-section-heading">
        <h2>Fresh Vegetables</h2>
        <span>12 products</span>
      </div>

      {/* Product Grid */}
      <div className="veg-grid">
        {vegetables.map((item) => (
          <div className="veg-card" key={item.id}>

            <div className="veg-image">
              <span className="veg-delivery">10 min</span>
              {item.emoji}
            </div>

            <div className="veg-info">
              <h3>{item.name}</h3>
              <p>{item.quantity}</p>

              <div className="veg-bottom">
                <div>
                  <strong>₹{item.price}</strong>
                  <del>₹{item.oldPrice}</del>
                </div>

               <button onClick={() => dispatch(addToCart(item))}>
                  AddToCart
      </button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Veg;
