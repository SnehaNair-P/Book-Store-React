import './Nav.css';
import logo from "../Navbar/Images/logo.png";
import { useState } from "react";



function Navbar({ onLoginClick, onLogout, isLoggedIn, showAuthButtons = true  }){
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);


    return(
        <div className="Navbar">
            <div className='logo'>
                <div  className='logo-img'>
                <img src={logo} alt='Logo'/>
                </div>
                <div className='logo-name'>
                    <h1>BookStore</h1>
                    <h5>Books for all</h5>
                </div>
                
            </div>
             <div className={`list ${menuOpen ? "active" : ""}`}>
                <a href='/home'>Home</a>
                <a href='wishlist'>Wishlist</a>
                <a href='/Contact'>Contact Us</a>
                <a href='/Cart'>Cart</a>
            </div>

         {showAuthButtons && (
          <div className='logout'>
        {isLoggedIn ? (
          <button onClick={onLogout}>LOGOUT</button>
        ) : (
          <><button onClick={onLoginClick}>LOGIN</button><button onClick={onLoginClick}>REGISTER</button></>
        )}
      </div>
          )}
              {/* Hamburger Button */}
      <div className="hamburger" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>

        </div>
    );
}
export default Navbar;