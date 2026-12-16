import { BrowserRouter, Link, Navigate, NavLink, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import AboutUs from "./AboutUs";
import Cart from "./Cart";
import "./App.css";

function App() {
  let cartItems = useSelector(globalState => globalState.cart); 
  let totalItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <BrowserRouter>
      <ToastContainer position="top-center" autoClose={3000} theme="colored" />
      <nav className="app-nav" aria-label="Primary">
        <NavLink to="/home">Home</NavLink>
        <NavLink to="/veg">Veg</NavLink>
        <NavLink to="/nonveg">NonVeg</NavLink>
        <NavLink to="/aboutus">AboutUS</NavLink>
        <Link to='/cart'>Cart {totalItemsCount}</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<NonVeg />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/cart" element={<Cart />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
