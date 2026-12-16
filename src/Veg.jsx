
import { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { addToCart } from "./CartSlice";
import "./Veg.css";
import { QRCode } from 'react-qr-code';	


const vegetables = [
  { id: 1, name: "Tomato", quantity: "500 g", price: 25, oldPrice: 30, emoji: "🍅", category: "Fresh Vegetables" },
  { id: 2, name: "Potato", quantity: "1 kg", price: 35, oldPrice: 40, emoji: "🥔", category: "Root Vegetables" },
  { id: 3, name: "Onion", quantity: "1 kg", price: 45, oldPrice: 55, emoji: "🧅", category: "Root Vegetables" },
  { id: 4, name: "Carrot", quantity: "500 g", price: 40, oldPrice: 50, emoji: "🥕", category: "Root Vegetables" },
  { id: 5, name: "Broccoli", quantity: "1 pc", price: 60, oldPrice: 75, emoji: "🥦", category: "Leafy Vegetables" },
  { id: 6, name: "Capsicum", quantity: "500 g", price: 35, oldPrice: 45, emoji: "🫑", category: "Fresh Vegetables" },
  { id: 7, name: "Cucumber", quantity: "500 g", price: 20, oldPrice: 25, emoji: "🥒", category: "Fresh Vegetables" },
  { id: 8, name: "Brinjal", quantity: "500 g", price: 30, oldPrice: 40, emoji: "🍆", category: "Fresh Vegetables" },
  { id: 9, name: "Green Chilli", quantity: "100 g", price: 15, oldPrice: 20, emoji: "🌶️", category: "Fresh Vegetables" },
  { id: 10, name: "Cauliflower", quantity: "1 pc", price: 35, oldPrice: 45, emoji: "🥬", category: "Leafy Vegetables" },
  { id: 11, name: "Pumpkin", quantity: "500 g", price: 25, oldPrice: 30, emoji: "🎃", category: "Fresh Vegetables" },
  { id: 12, name: "Lemon", quantity: "4 pcs", price: 20, oldPrice: 25, emoji: "🍋", category: "Fresh Vegetables" },
];

const vegCategories = ["All", "Leafy Vegetables", "Root Vegetables", "Fresh Vegetables"];

function Veg() {
  let dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredVegetables = vegetables.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart!`);

  };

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
        <input
          type="text"
          placeholder="Search vegetables..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="button" aria-label="Search vegetables">🔍</button>
      </div>

      {/* Filters */}
      <div className="veg-filters">
        {vegCategories.map((category) => (
          <button
            key={category}
            type="button"
            className={selectedCategory === category ? "active" : ""}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Product Section */}
      <div className="veg-section-heading">
        <h2>{selectedCategory === "All" ? "Fresh Vegetables" : selectedCategory}</h2>
        <span>{filteredVegetables.length} products</span>
      </div>

      {/* Product Grid */}
      {filteredVegetables.length === 0 ? (
        <p style={{ padding: "30px 0", color: "#666" }}>
          No vegetables found matching your search.
        </p>
      ) : (
        <div className="veg-grid">
          {filteredVegetables.map((item) => (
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

                  <button type="button" onClick={() => handleAddToCart(item)}>
                    AddToCart
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default Veg;
