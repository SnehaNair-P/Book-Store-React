import React, { useState, useEffect, useRef } from "react";
import { Offcanvas, Button } from "react-bootstrap";
import api from "../../utils/BaseUrl.js";
import "./SellerDashboard.css";
import defaultFoto from "../Buyer/Navbar/Images/profile.png";
import AddProductModal from "./AddProduct.jsx";
// import Products from "../Buyer/Products/Products.jsx";
// import ProductsCard from "../Buyer/Products/ProductCard.jsx";

function SellerDashboardDrawer({ show, handleClose }) {
  const [seller, setSeller] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!show) return;

    const role = localStorage.getItem("role");
    const userData = JSON.parse(localStorage.getItem("user"));
    if (role !== "seller") return;

    setSeller(userData);
    setPhotoPreview(userData?.photo || null);
  }, [show]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    const formData = new FormData();
    formData.append("photo", selectedFile);

    try {
      const res = await api.post("/seller/upload-photo", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data?.photoUrl) {
        setPhotoPreview(res.data.photoUrl);
        const updatedSeller = { ...seller, photo: res.data.photoUrl };
        localStorage.setItem("user", JSON.stringify(updatedSeller));
        setSeller(updatedSeller);
      }
    } catch (error) {
      console.error("Error uploading photo:", error);
    }
  };

  return (
    <>
      <Offcanvas show={show} onHide={handleClose} placement="end" className="seller-drawer">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Seller Profile</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          {seller && (
            <div className="seller-profile">
              <div className="profile-pic-wrapper">
                <img
                  src={photoPreview || defaultFoto}
                  alt="Seller"
                  className="seller-foto"
                />
                <div
                  className="edit-icon"
                  onClick={() => fileInputRef.current.click()}
                >
                  <i className="bi bi-camera-fill"></i>
                </div>
                <input
                  type="file"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  accept="image/*"
                  onChange={handleFileChange}
                />
              </div>

              {selectedFile && (
                <Button
                  variant="primary"
                  onClick={handleUpload}
                  className="upload-btn"
                >
                  Save Photo
                </Button>
              )}

              <h3 className="seller-name">{seller.name}</h3>
              <p className="seller-email">{seller.email}</p>
              <Button
                variant="success"
                onClick={() => setShowProductModal(true)} 
                className="add-product-btn"
              >
                + Add Book
              </Button>
            </div>
          )}
        </Offcanvas.Body>
      </Offcanvas>

      {/* Add Product Modal */}
      <AddProductModal
        show={showProductModal}
        handleClose={() => setShowProductModal(false)}
      />
    </>
  );
}

export default SellerDashboardDrawer;
