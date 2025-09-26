import React, { useState, useEffect } from 'react';
import Footer from '../Components/Buyer/Footer/Footer';
import Navbar from '../Components/Buyer/Navbar/Nav';
import Products from '../Components/Buyer/Products/Products';
import LoginModal from '../Pages/Login'; 
import { useNavigate } from 'react-router-dom';

function Home() {
  const [modalShow, setModalShow] = useState(false); 
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();


    useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

      if (!token) {
    setIsLoggedIn(false);
  } else {
    setIsLoggedIn(true);
    if (role === "seller") {
      navigate("/seller-home");
    }
  }
}, [navigate]);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setModalShow(false);
  };

const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("user");   // ✅ clear the user object
  setIsLoggedIn(false);
  navigate("/"); // This will now render <Register /> because user = null
};


  return (
    <div className='home'>
      <Navbar
        onLoginClick={() => setModalShow(true)}
        onLogout={handleLogout}
        isLoggedIn={isLoggedIn}
      />
      <Products />
      <Footer />

      <LoginModal
        show={modalShow}
        onHide={() => setModalShow(false)}
        onLoginSuccess={handleLoginSuccess}
      />

    </div>
  );
}

export default Home;
