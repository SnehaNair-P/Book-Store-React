import logo from "../Components/Buyer/Navbar/Images/logo.png";
import '../Components/Buyer/Navbar/Nav.css';
import "./Cart.css";
import { useState } from "react";

function CartNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div className="cart-Navbar">
      <div className='cart-logo'>
        <div className='cart-logo-img'>
          <img src={logo} alt='Logo'/>
        </div>
        <div className='cart-logo-name'>
          <h1>BookStore</h1>
          <h5>Books for all</h5>
        </div>
      </div>

      {/* Links */}
      <div className={`cart-list ${menuOpen ? "active" : ""}`}>
        <a href='/home'>Home</a>
        <a href='/Contact'>Contact Us</a>
        <a href="/wishlist">Wishlist</a>
      </div>

      {/* Hamburger */}
      <div className="cart-hamburger" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
}

export default CartNav;
