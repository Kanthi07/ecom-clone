
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./AboutUs.css";

function AboutUs() {
  const navigate = useNavigate();

  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <p className="about-subtitle">ABOUT OUR STORE</p>
          <h1>Groceries made simple, fresh and fast!</h1>
          <p>
            Your everyday grocery shopping, made easier.
            Get fresh vegetables, fruits, dairy products and
            more delivered right to your doorstep.
          </p>
          <button type="button" onClick={() => navigate("/veg")}>
            Start Shopping →
          </button>
        </div>

        <div className="about-hero-image">
          🛒🥦🍎
        </div>
      </section>

      {/* Introduction */}
      <section className="about-intro">
        <h2>Who We Are</h2>
        <p>
          We are an online grocery delivery platform focused on
          making everyday shopping convenient and hassle-free.
          From fresh vegetables to daily essentials, we bring
          everything you need closer to home.
        </p>
      </section>

      {/* Highlights */}
      <section className="about-stats">
        <div className="stat-card">
          <span>🥬</span>
          <h2>Fresh Products</h2>
          <p>Quality products for everyday needs.</p>
        </div>

        <div className="stat-card">
          <span>⚡</span>
          <h2>Quick Delivery</h2>
          <p>Convenience delivered to your doorstep.</p>
        </div>

        <div className="stat-card">
          <span>💰</span>
          <h2>Best Prices</h2>
          <p>Affordable options for your shopping.</p>
        </div>

        <div className="stat-card">
          <span>❤️</span>
          <h2>Customer First</h2>
          <p>Your satisfaction is our priority.</p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="about-why">
        <div className="about-why-image">
          🥕🥑🍅
        </div>

        <div className="about-why-content">
          <p className="about-subtitle">WHY CHOOSE US?</p>
          <h2>Your daily needs, all in one place.</h2>

          <ul>
            <li>✓ Wide range of grocery products</li>
            <li>✓ Fresh fruits and vegetables</li>
            <li>✓ Easy and convenient ordering</li>
            <li>✓ Affordable prices and great deals</li>
            <li>✓ Simple and secure shopping experience</li>
          </ul>
        </div>
      </section>

      {/* Services */}
      <section className="about-services">
        <h2>Everything You Need</h2>
        <p>Explore our wide range of shopping categories.</p>

        <div className="services-grid">
          <div onClick={() => navigate("/veg")} style={{ cursor: "pointer" }}>
            🥦 <h3>Vegetables</h3>
          </div>
          <div onClick={() => navigate("/veg")} style={{ cursor: "pointer" }}>
            🍎 <h3>Fruits</h3>
          </div>
          <div onClick={() => navigate("/home")} style={{ cursor: "pointer" }}>
            🥛 <h3>Dairy Products</h3>
          </div>
          <div onClick={() => navigate("/nonveg")} style={{ cursor: "pointer" }}>
            🍗 <h3>Meat & Seafood</h3>
          </div>
          <div onClick={() => navigate("/home")} style={{ cursor: "pointer" }}>
            🍪 <h3>Snacks</h3>
          </div>
          <div onClick={() => navigate("/home")} style={{ cursor: "pointer" }}>
            🧴 <h3>Daily Essentials</h3>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="about-contact">
        <h2>We're Here to Help!</h2>
        <p>
          Have questions or suggestions? We'd love to hear from you.
        </p>
        <button
          type="button"
          onClick={() => toast.info("Contact us at support@blinkitdemo.com")}
        >
          Contact Us →
        </button>
      </section>

    </div>
  );
}

export default AboutUs;
