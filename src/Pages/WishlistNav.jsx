// import logo from "../Components/Buyer/Navbar/Images/logo.png";
// import '../Components/Buyer/Navbar/Nav.css';
// import "./WishlistNav.css";

// function WishlistNav(){




//     return(
//         <div className="wish-Navbar">
//             <div className='wish-logo'>
//                 <div  className='wish-logo-img'>
//                 <img src={logo} alt='Logo'/>
//                 </div>
//                 <div className='wish-logo-name'>
//                     <h1>BookStore</h1>
//                     <h5>Books for all</h5>
//                 </div>
                
//             </div>
//             <div className='wish-list'>
//                 <a href='/home'>Home</a>
//                 <a href='/Contact'>Contact Us</a>
//                 <a href="/cart">Cart</a>
//             </div>

//       </div>
//           )}
     


// export default WishlistNav;



import logo from "../Components/Buyer/Navbar/Images/logo.png";
import '../Components/Buyer/Navbar/Nav.css';
import "./WishlistNav.css";
import { useState } from "react";

function WishlistNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div className="wish-Navbar">
      <div className='wish-logo'>
        <div className='wish-logo-img'>
          <img src={logo} alt='Logo'/>
        </div>
        <div className='wish-logo-name'>
          <h1>BookStore</h1>
          <h5>Books for all</h5>
        </div>
      </div>

      {/* Links */}
      <div className={`wish-list ${menuOpen ? "active" : ""}`}>
        <a href='/home'>Home</a>
        <a href='/Contact'>Contact Us</a>
        <a href="/cart">Cart</a>
      </div>

      {/* Hamburger */}
      <div className="wish-hamburger" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
}

export default WishlistNav;
