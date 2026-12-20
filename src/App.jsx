
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate
} from "react-router-dom";

import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Desserts from "./Desserts";

import "./App.css";
import Aboutus from "./Aboutus";
import Cart from "./Cart";
import { useSelector } from "react-redux";
import CoolDrinks from "./CoolDrinks";

function App() {
  let CartItems = useSelector(globalState => globalState.cart);
  return (
    <BrowserRouter>
      <div>
         <nav className="navbar">
          <h1 className="brand-logo">
            ✦ FOODIE<span>.</span>
         </h1>
          <Link to="/home">Home</Link>
          <Link to="/veg">Veg</Link>
          <Link to="/nonveg">Non-Veg</Link>
          <Link to="/desserts">Desserts</Link>
          <Link to="/CoolDrinks">Cool Drinks</Link>
          <Link to='/cart'>Cart {CartItems.length}</Link>
          <Link to="/aboutus">About Us</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<Nonveg />} />
          <Route path="/desserts" element={<Desserts />} />
          <Route path="/CoolDrinks" element={<CoolDrinks />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/aboutus" element={<Aboutus />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;