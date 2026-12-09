
import { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { addToCart } from "./CartSlice";
import "./NonVeg.css";

const products = [
  { id: 1, name: "Chicken Curry Cut", quantity: "500 g", price: 145, oldPrice: 170, emoji: "🍗", tag: "Bestseller", category: "Chicken" },
  { id: 2, name: "Chicken Breast", quantity: "500 g", price: 180, oldPrice: 210, emoji: "🍗", tag: "Fresh", category: "Chicken" },
  { id: 3, name: "Chicken Drumsticks", quantity: "500 g", price: 160, oldPrice: 190, emoji: "🍗", tag: "Popular", category: "Chicken" },
  { id: 4, name: "Chicken Wings", quantity: "500 g", price: 130, oldPrice: 155, emoji: "🍖", tag: "Fresh", category: "Chicken" },
  { id: 5, name: "Boneless Chicken", quantity: "500 g", price: 190, oldPrice: 220, emoji: "🥩", tag: "Bestseller", category: "Chicken" },
  { id: 6, name: "Mutton Curry Cut", quantity: "500 g", price: 380, oldPrice: 420, emoji: "🍖", tag: "Fresh", category: "Mutton" },
  { id: 7, name: "Fresh Fish", quantity: "500 g", price: 160, oldPrice: 190, emoji: "🐟", tag: "Fresh", category: "Fish & Seafood" },
  { id: 8, name: "Prawns", quantity: "250 g", price: 180, oldPrice: 210, emoji: "🦐", tag: "Popular", category: "Fish & Seafood" },
  { id: 9, name: "Chicken Keema", quantity: "500 g", price: 175, oldPrice: 200, emoji: "🥩", tag: "Fresh", category: "Chicken" },
  { id: 10, name: "Whole Chicken", quantity: "1 kg", price: 220, oldPrice: 250, emoji: "🍗", tag: "Bestseller", category: "Chicken" },
  { id: 11, name: "Eggs", quantity: "6 pcs", price: 42, oldPrice: 48, emoji: "🥚", tag: "Popular", category: "Eggs" },
  { id: 12, name: "Fish Fillet", quantity: "250 g", price: 140, oldPrice: 165, emoji: "🐟", tag: "Fresh", category: "Fish & Seafood" },
];

const nonVegCategories = ["All", "Chicken", "Mutton", "Fish & Seafood", "Eggs"];

function NonVeg() {
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart!`);
  };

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
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="button" aria-label="Search non-veg products">🔍</button>
      </div>

      {/* Categories */}
      <div className="nonveg-categories">
        {nonVegCategories.map((category) => (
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

      {/* Heading */}
      <div className="nonveg-heading">
        <h2>{selectedCategory === "All" ? "Fresh Non-Veg Products" : selectedCategory}</h2>
        <span>{filteredProducts.length} products</span>
      </div>

      {/* Products */}
      {filteredProducts.length === 0 ? (
        <p style={{ padding: "30px 0", color: "#666" }}>
          No non-veg products found matching your search.
        </p>
      ) : (
        <div className="nonveg-grid">
          {filteredProducts.map((product) => (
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
                  <button type="button" onClick={() => handleAddToCart(product)}>
                    ADD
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

export default NonVeg;
