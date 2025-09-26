// import { useState } from "react";
// import SellerDashboardModal from "./SellerDashboard.jsx";
// import logo from "../Buyer/Navbar/Images/logo.png";
// import profile from "../Buyer/Navbar/Images/profile.png";
// import "./SellerNavbar.css";

// function SellerNavbar({ onLoginClick, onLogout, isLoggedIn, showAuthButtons = true }) {
//   const [showDashboard, setShowDashboard] = useState(false);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const userData = JSON.parse(localStorage.getItem("user"));

//   return (
//     <>
//       <div className="Navbar-seller">
//         <div className="logo-seller">
//           <div className="logo-img-seller">
//             <img src={logo} alt="Logo" />
//           </div>
//           <div className="logo-name-seller">
//             <h1>BookStore</h1>
//             <h5>Books for all</h5>
//           </div>
//         </div>

// <div className="listseller">
//         <div className="list-seller">
//           <a href="/seller-home">Home</a>
//           <a href="/SellerContact">Contact Us</a>
//         </div>

//         {isLoggedIn && userData && (
//           <div
//             className="profile-icon-seller"
//             onClick={() => setShowDashboard(true)}
//             style={{ cursor: "pointer" }}
//           >
//             <img
//               src={profile}
//               alt="Profile"
//               style={{
//                 width: "40px",
//                 height: "40px",
//                 borderRadius: "50%",
//                 objectFit: "cover"
//               }}
//             />
//           </div>
//         )}

//         {showAuthButtons && (
//           <div className="logout-seller">
//             {isLoggedIn ? (
//               <button onClick={onLogout}>LOGOUT</button>
//             ) : (
//               <button onClick={onLoginClick}>LOGIN</button>
//             )}
//           </div>
//         )}
//       </div>

//        {/* ✅ Hamburger for mobile */}
//         <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
//           <span></span>
//           <span></span>
//           <span></span>
//         </div>
//       </div>

//       {/* ✅ Mobile dropdown menu */}
//       {menuOpen && (
//         <div className="mobile-menu">
//           <a href="/seller-home" onClick={() => setMenuOpen(false)}>Home</a>
//           <a href="/SellerContact" onClick={() => setMenuOpen(false)}>Contact Us</a>
//           {isLoggedIn ? (
//             <button onClick={onLogout}>LOGOUT</button>
//           ) : (
//             <button onClick={onLoginClick}>LOGIN</button>
//           )}
//         </div>
//       )}


//       <SellerDashboardModal
//         show={showDashboard}
//         handleClose={() => setShowDashboard(false)}
//       />
//     </>
//   );
// }

// export default SellerNavbar;



import { useState } from "react";
import SellerDashboardModal from "./SellerDashboard.jsx";
import logo from "../Buyer/Navbar/Images/logo.png";
import profile from "../Buyer/Navbar/Images/profile.png";
import "./SellerNavbar.css";

function SellerNavbar({ onLoginClick, onLogout, isLoggedIn, showAuthButtons = true }) {
  const [showDashboard, setShowDashboard] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const userData = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      <div className="Navbar-seller">
        <div className="logo-seller">
          <div className="logo-img-seller">
            <img src={logo} alt="Logo" />
          </div>
          <div className="logo-name-seller">
            <h1>BookStore</h1>
            <h5>Books for all</h5>
          </div>
        </div>

        <div className="listseller">
          <div className="list-seller">
            <a href="/seller-home">Home</a>
            <a href="/SellerContact">Contact Us</a>
          </div>

          {isLoggedIn && userData && (
            <div
              className="profile-icon-seller"
              onClick={() => setShowDashboard(true)}
              style={{ cursor: "pointer" }}
            >
              <img
                src={profile}
                alt="Profile"
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
              />
            </div>
          )}

          {showAuthButtons && (
            <div className="logout-seller">
              {isLoggedIn ? (
                <button onClick={onLogout}>LOGOUT</button>
              ) : (
                <button onClick={onLoginClick}>LOGIN</button>
              )}
            </div>
          )}
        </div>

        {/* ✅ Hamburger for mobile */}
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* ✅ Mobile dropdown menu */}
      {menuOpen && (
        <div className="mobile-menu">
          <a href="/seller-home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="/SellerContact" onClick={() => setMenuOpen(false)}>Contact Us</a>

          {isLoggedIn && userData && (
            <div
              className="profile-icon-seller"
              onClick={() => {
                setShowDashboard(true);
                setMenuOpen(false);
              }}
              style={{ cursor: "pointer", justifyContent: "center" }}
            >
              <img
                src={profile}
                alt="Profile"
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
              />
            </div>
          )}

          {isLoggedIn ? (
            <button onClick={onLogout}>LOGOUT</button>
          ) : (
            <button onClick={onLoginClick}>LOGIN</button>
          )}
        </div>
      )}

      <SellerDashboardModal
        show={showDashboard}
        handleClose={() => setShowDashboard(false)}
      />
    </>
  );
}

export default SellerNavbar;
