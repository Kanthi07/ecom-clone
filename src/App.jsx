import { BrowserRouter, Link, Navigate, NavLink, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import AboutUs from "./AboutUs";
import Cart from "./Cart";
import "./App.css";

function App() {
  let cartItems = useSelector(globalState => globalState.cart); 
  return (
    <BrowserRouter>
      <nav className="app-nav" aria-label="Primary">
        <NavLink to="/home">Home</NavLink>
        <NavLink to="/veg">Veg</NavLink>
        <NavLink to="/nonveg">NonVeg</NavLink>
        <NavLink to="/aboutus">AboutUS</NavLink>
        <Link to='/cart'>Cart {cartItems.length}</Link>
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
