import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, NavLink, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import AboutUs from "./AboutUs";
import Cart from "./Cart";
import Register from "./Register";
import Login from "./Login";
import "./App.css";

function getLoggedInUser() {
  try {
    return JSON.parse(localStorage.getItem("loggedInUser"));
  } catch {
    return null;
  }
}

function App() {
  let cartItems = useSelector(globalState => globalState.cart); 
  let totalItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const [user, setUser] = useState(getLoggedInUser);

  useEffect(() => {
    const syncAuth = () => setUser(getLoggedInUser());
    window.addEventListener("authChange", syncAuth);
    window.addEventListener("storage", syncAuth);
    return () => {
      window.removeEventListener("authChange", syncAuth);
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  let logoutLogics = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
    window.dispatchEvent(new Event("authChange"));
    toast.info("Logged out successfully");
  };

  return (
    <BrowserRouter>
      <ToastContainer position="top-center" autoClose={3000} theme="colored" />
      <header className="app-header">
        <nav className="app-nav" aria-label="Primary">
          <div className="nav-links">
            <NavLink to="/home">
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5Z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Home</span>
            </NavLink>
            <NavLink to="/veg">
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Veg</span>
            </NavLink>
            <NavLink to="/nonveg">
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M15.4 15.63a7.875 6 135 0 1 1.69-9.19 7.875 6 135 0 1 9.19-1.69 7.875 6 135 0 1-1.69 9.19 7.875 6 135 0 1-9.19 1.69Z" strokeLinecap="round" strokeLinejoin="round" />
                <path d="m11.5 12.5-6.4 6.4a2.12 2.12 0 1 1-3-3l6.4-6.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Non-Veg</span>
            </NavLink>
            <NavLink to="/aboutus">
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 16v-4M12 8h.01" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>About Us</span>
            </NavLink>
            <NavLink to="/cart" className="nav-cart-link">
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M6 7h12l-1 13H7L6 7Z" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 7a3 3 0 0 1 6 0" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Cart</span>
              <span className="nav-cart-count">{totalItemsCount}</span>
            </NavLink>
          </div>

          <div className="nav-auth">
            {user ? (
              <>
                <span className="nav-user-badge">
                  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <span>{user.name || user.username || user.email}</span>
                </span>
                <button type="button" className="nav-auth-pill" onClick={logoutLogics}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="nav-login-link">
                  Sign In
                </NavLink>
                <NavLink to="/register" className="nav-auth-pill">
                  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M19 8v6M22 11h-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>Sign Up</span>
                </NavLink>
              </>
            )}
          </div>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<NonVeg />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
