
import React from "react";
import "./Home.css";

const categories = [
  { name: "Fruits & Vegetables", emoji: "🥑" },
  { name: "Dairy & Breakfast", emoji: "🥛" },
  { name: "Snacks & Munchies", emoji: "🍿" },
  { name: "Cold Drinks", emoji: "🥤" },
  { name: "Instant Food", emoji: "🍜" },
  { name: "Bakery & Biscuits", emoji: "🍪" },
  { name: "Personal Care", emoji: "🧴" },
  { name: "Household", emoji: "🧹" },
];

const products = [
  { id: 1, name: "Amul Taaza Milk", quantity: "500 ml", price: 29, oldPrice: 32, emoji: "🥛" },
  { id: 2, name: "Fresh Bananas", quantity: "6 pcs", price: 40, oldPrice: 50, emoji: "🍌" },
  { id: 3, name: "Potato Chips", quantity: "52 g", price: 20, oldPrice: 25, emoji: "🍟" },
  { id: 4, name: "Coca Cola", quantity: "750 ml", price: 40, oldPrice: 45, emoji: "🥤" },
  { id: 5, name: "Fresh Tomatoes", quantity: "500 g", price: 25, oldPrice: 30, emoji: "🍅" },
  { id: 6, name: "Brown Bread", quantity: "400 g", price: 45, oldPrice: 50, emoji: "🍞" },
];

function Home() {
  return (
    <div className="home">

      {/* Header */}
      <header className="header">
        <div className="logo">blink<span>it</span></div>

        <div className="location">
          <strong>Delivery in 10 minutes</strong>
          <p>Hyderabad, India ⌄</p>
        </div>

        <div className="profile">👤</div>
      </header>

      {/* Search */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search for groceries, vegetables and more..."
        />
        <button>🔍</button>
      </div>

      {/* Banner */}
      <section className="banner">
        <div>
          <p className="banner-small">EVERYDAY ESSENTIALS</p>
          <h1>Groceries at your doorstep!</h1>
          <p>Fresh products. Great prices. Fast delivery.</p>
          <button>Shop Now →</button>
        </div>
        <div className="banner-image">🛒🥦🍎</div>
      </section>

      {/* Categories */}
      <section className="section">
        <h2>Shop by Category</h2>

        <div className="category-grid">
          {categories.map((category) => (
            <div className="category-card" key={category.name}>
              <div className="category-image">{category.emoji}</div>
              <p>{category.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="section">
        <div className="section-heading">
          <h2>Best Sellers</h2>
          <a href="#">See all →</a>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                {product.emoji}
                <span>10 min</span>
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.quantity}</p>

                <div className="product-bottom">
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
      </section>

    </div>
  );
}

export default Home;
