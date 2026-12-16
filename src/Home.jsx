
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { addToCart } from "./CartSlice";
import "./Home.css";

const categories = [
  { name: "Fruits & Vegetables", emoji: "🥑", route: "/veg" },
  { name: "Dairy & Breakfast", emoji: "🥛" },
  { name: "Snacks & Munchies", emoji: "🍿" },
  { name: "Cold Drinks", emoji: "🥤" },
  { name: "Instant Food", emoji: "🍜" },
  { name: "Bakery & Biscuits", emoji: "🍪" },
  { name: "Personal Care", emoji: "🧴" },
  { name: "Household", emoji: "🧹" },
];

const products = [
  { id: 1, name: "Amul Taaza Milk", quantity: "500 ml", price: 29, oldPrice: 32, emoji: "🥛", category: "Dairy & Breakfast" },
  { id: 2, name: "Fresh Bananas", quantity: "6 pcs", price: 40, oldPrice: 50, emoji: "🍌", category: "Fruits & Vegetables" },
  { id: 3, name: "Potato Chips", quantity: "52 g", price: 20, oldPrice: 25, emoji: "🍟", category: "Snacks & Munchies" },
  { id: 4, name: "Coca Cola", quantity: "750 ml", price: 40, oldPrice: 45, emoji: "🥤", category: "Cold Drinks" },
  { id: 5, name: "Fresh Tomatoes", quantity: "500 g", price: 25, oldPrice: 30, emoji: "🍅", category: "Fruits & Vegetables" },
  { id: 6, name: "Brown Bread", quantity: "400 g", price: 45, oldPrice: 50, emoji: "🍞", category: "Bakery & Biscuits" },
];

function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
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

  const handleCategoryClick = (category) => {
    if (category.route) {
      navigate(category.route);
      return;
    }
    const nextCategory =
      selectedCategory === category.name ? "All" : category.name;
    setSelectedCategory(nextCategory);
    if (nextCategory === "All") {
      toast.info("Showing all Best Sellers");
    } else {
      toast.info(`Filtered Best Sellers: ${category.name}`);
    }
  };

  return (
    <div className="home">

      {/* Header */}
      <header className="header">
        <div className="logo">blink<span>it</span></div>

        <div className="location">
          <strong>Delivery in 10 minutes</strong>
          <p>Hyderabad, India ⌄</p>
        </div>

        <div
          className="profile"
          onClick={() => toast.info("Delivering to Hyderabad, India in 10 minutes!")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              toast.info("Delivering to Hyderabad, India in 10 minutes!");
            }
          }}
        >
          👤
        </div>
      </header>

      {/* Search */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search for groceries, vegetables and more..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <button
            type="button"
            className="search-clear"
            aria-label="Clear search"
            onClick={() => setSearchTerm("")}
          >
            ✕
          </button>
        )}
        <button type="button" aria-label="Search groceries">🔍</button>
      </div>

      {/* Banner */}
      <section className="banner">
        <div>
          <p className="banner-small">EVERYDAY ESSENTIALS</p>
          <h1>Groceries at your doorstep!</h1>
          <p>Fresh products. Great prices. Fast delivery.</p>
          <button type="button" onClick={() => navigate("/veg")}>Shop Now →</button>
        </div>
        <div className="banner-image">🛒🥦🍎</div>
      </section>

      {/* Categories */}
      <section className="section">
        <h2>Shop by Category</h2>

        <div className="category-grid">
          {categories.map((category) => (
            <div
              className={`category-card ${selectedCategory === category.name ? "active" : ""}`}
              key={category.name}
              onClick={() => handleCategoryClick(category)}
            >
              <div className="category-image">{category.emoji}</div>
              <p>{category.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="section">
        <div className="section-heading">
          <h2>
            {selectedCategory === "All" ? "Best Sellers" : selectedCategory}
          </h2>
          <div className="section-heading-actions">
            {selectedCategory !== "All" && (
              <button
                type="button"
                className="clear-filter-btn"
                onClick={() => setSelectedCategory("All")}
              >
                Show all
              </button>
            )}
            <Link to="/veg">See all →</Link>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <p className="empty-products">
            No products found matching your filter.
          </p>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => {
              const discountPercent = Math.round(
                ((product.oldPrice - product.price) / product.oldPrice) * 100,
              );
              return (
                <div className="product-card" key={product.id}>
                  <div className="product-image">
                    {product.emoji}
                    <span className="delivery-badge">⚡ 10 min</span>
                    {discountPercent > 0 && (
                      <span className="discount-badge">{discountPercent}% OFF</span>
                    )}
                  </div>

                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p>{product.quantity}</p>

                    <div className="product-bottom">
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
              );
            })}
          </div>
        )}
      </section>

    </div>
  );
}

export default Home;
