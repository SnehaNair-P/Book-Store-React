import React, { useState, useEffect } from "react";
import SellerNavbar from "../Components/Seller/SellerNavbar.jsx";
import Footer from "../Components/Buyer/Footer/Footer";
import api from "../utils/BaseUrl.js";
import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import SellerBookEditModal from "../Components/Seller/SellerEdit.jsx";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import "./SellerHome.css";

function SellerHome() {
  const [books, setBooks] = useState([]);
  const token = localStorage.getItem("token");
  const userData = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const [editBook, setEditBook] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  // Delete modal states
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [bookToDelete, setBookToDelete] = useState(null);
  const [deleteMessage, setDeleteMessage] = useState("");
  const [deleteMessageType, setDeleteMessageType] = useState("");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; // number of books per page

  const handleEdit = (book) => {
    setEditBook(book);
    setShowEditModal(true);
  };

  useEffect(() => {
    if (!userData?._id) return;

    api
      .get(`/seller/${userData._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setBooks(res.data))
      .catch((err) => console.error("Error fetching seller books:", err));
  }, []);

  // ✅ Logout handler for sellers
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    navigate("/");
  };

  // ✅ Handle delete inside modal
  const handleDelete = async () => {
    try {
      await api.delete(`/seller/${bookToDelete}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setBooks((prevBooks) =>
        prevBooks.filter((b) => b._id !== bookToDelete)
      );

      setDeleteMessage("✅ Book deleted successfully!");
      setDeleteMessageType("success");

      // Close modal after short delay
      setTimeout(() => {
        setShowDeleteModal(false);
        setBookToDelete(null);
        setDeleteMessage("");
      }, 1500);
    } catch (err) {
      console.error("Error deleting book:", err);
      setDeleteMessage("❌ Failed to delete book. Please try again.");
      setDeleteMessageType("error");
    }
  };

  // ✅ Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentBooks = books.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(books.length / itemsPerPage);

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  return (
    <div className="seller-home">
      <SellerNavbar isLoggedIn={!!token} onLogout={handleLogout} />

      <div className="seller-books" style={{ padding: "30px 58px" }}>
        {currentBooks.length > 0 ? (
          currentBooks.map((book) => (
            <Card key={book._id} style={{ width: "100%" }}>
              <Card.Img
                variant="top"
                src={
                  book.image
                    ? `http://localhost:4000${encodeURI(book.image)}`
                    : "https://placehold.co/300x200"
                }
                style={{
                  height: "400px",
                  objectFit: "scale-down",
                  padding: "10px 10px",
                }}
              />
              <Card.Body>
                <Card.Title>{book.title}</Card.Title>
                <Card.Text>{book.author}</Card.Text>
                <Card.Text>{book.description}</Card.Text>
                <Card.Text>₹{book.price}</Card.Text>

                <div
                  className="d-flex gap-3 mt-3 justify-content-center"
                  style={{ gap: "20px" }}
                >
                  <Button
                    variant="primary"
                    onClick={() => handleEdit(book)}
                    style={{
                      backgroundColor: "green",
                      width: "130px",
                      height: "50px",
                    }}
                  >
                    Edit
                  </Button>

                  <Button
                    variant="danger"
                    onClick={() => {
                      setBookToDelete(book._id);
                      setShowDeleteModal(true);
                      setDeleteMessage("");
                      setDeleteMessageType("");
                    }}
                    style={{
                      backgroundColor: "crimson",
                      width: "130px",
                      height: "50px",
                    }}
                  >
                    Delete
                  </Button>
                </div>
              </Card.Body>
            </Card>
          ))
        ) : (
          <p>No books found. Add your first one!</p>
        )}
      </div>

      {/* ✅ Pagination UI */}
      {totalPages > 1 && (
        <Stack spacing={2} alignItems="center" sx={{ marginTop: 4, marginBottom: 4 }}>
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={handlePageChange}
            color="primary"
            variant="outlined"
            shape="rounded"
          />
        </Stack>
      )}

      {/* Edit Modal */}
      <SellerBookEditModal
        show={showEditModal}
        onHide={() => setShowEditModal(false)}
        book={editBook}
        setBooks={setBooks}
      />

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal show fade d-block" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5
                  className="modal-title"
                  style={{
                    color: "crimson",
                    fontWeight: "bold",
                    textAlign: "center",
                    fontSize: "20px",
                    letterSpacing: "1px",
                  }}
                >
                  Confirm Delete
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowDeleteModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to delete this book?</p>

                {deleteMessage && (
                  <div
                    className={`alert ${
                      deleteMessageType === "success"
                        ? "alert-success"
                        : "alert-danger"
                    } mt-3`}
                  >
                    {deleteMessage}
                  </div>
                )}
              </div>
              <div className="modal-footer">
                <Button
                  variant="secondary"
                  onClick={() => setShowDeleteModal(false)}
                  disabled={deleteMessageType === "success"}
                >
                  Cancel
                </Button>
                <Button
                  variant="danger"
                  onClick={handleDelete}
                  disabled={deleteMessageType === "success"}
                >
                  Delete
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default SellerHome;
