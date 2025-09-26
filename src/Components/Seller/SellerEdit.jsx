import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import api from "../../utils/BaseUrl.js";
import { toast } from "react-toastify";
import "./SellerEdit.css";

function SellerBookEditModal({ show, onHide, book, setBooks }) {
  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    price: "",
    description: "",
    image: null,
  });

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title || "",
        author: book.author || "",
        price: book.price || "",
        description: book.description || "",
        image: null, // image will be uploaded only if user changes it
      });
    }
  }, [book]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, image: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formDataObj = new FormData();
      formDataObj.append("title", formData.title);
      formDataObj.append("author", formData.author);
      formDataObj.append("price", formData.price);
      formDataObj.append("description", formData.description);
      if (formData.image) {
        formDataObj.append("image", formData.image);
      }

const response = await api.put(
  `/seller/${book._id}`,  
  formDataObj,
  {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  }
);


      toast.success("Book updated successfully!");

      // ✅ update book list without refetch
setBooks((prev) =>
  prev.map((b) => (b._id === book._id ? response.data.book : b))
);


      onHide();
    } catch (error) {
      console.error("Error updating book:", error);
      toast.error("Failed to update book. Try again.");
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Edit Book</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Author</Form.Label>
            <Form.Control
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Price</Form.Label>
            <Form.Control
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              name="description"
              rows={3}
              value={formData.description}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Image</Form.Label>
            <Form.Control type="file" onChange={handleFileChange} />
            {book?.image && (
              <img
                src={`http://localhost:4000${book.image}`}
                alt="Book Preview"
                style={{ width: "100px", marginTop: "10px", marginLeft: "160px" }}
              />
            )}
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100">
            Update Book
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

export default SellerBookEditModal;
