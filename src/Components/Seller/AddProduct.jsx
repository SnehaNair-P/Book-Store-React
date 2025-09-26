// import React, { useState } from "react";
// import { Modal, Button, Form } from "react-bootstrap";
// import api from "../../utils/BaseUrl.js";

// function AddProductModal({ show, handleClose }) {
//   const [formData, setFormData] = useState({
//     title: "",
//     genre: "",
//     author: "",
//     price: "",
//     description: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };
// const handleSubmit = async (e) => {
//   e.preventDefault();
//   try {
//     // get token from localStorage (saved at login)
//     const token = localStorage.getItem("token");

//     await api.post(
//       "/books/add", // make sure route matches backend
//       formData,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`, // send token
//         },
//       }
//     );

//     alert("Book added successfully!");
//     handleClose();
//   } catch (error) {
//     console.error("Error adding product:", error);
//     alert(error.response?.data?.message || "Failed to add book");
//   }
// };


//   return (
//     <Modal show={show} onHide={handleClose} centered>
//       <Modal.Header closeButton>
//         <Modal.Title>Add New Book</Modal.Title>
//       </Modal.Header>
//       <Modal.Body>
//         <Form onSubmit={handleSubmit}>
//           <Form.Group className="mb-3">
//             <Form.Label>Title</Form.Label>
//             <Form.Control type="text" name="title" onChange={handleChange} required />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>Genre</Form.Label>
//             <Form.Control type="text" name="genre" onChange={handleChange} required />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>Author</Form.Label>
//             <Form.Control type="text" name="author" onChange={handleChange} required />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>Price</Form.Label>
//             <Form.Control type="number" name="price" onChange={handleChange} required />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>Description</Form.Label>
//             <Form.Control as="textarea" rows={3} name="description" onChange={handleChange} required />
//           </Form.Group>

//           <Button type="submit" variant="success" className="w-100">
//             Submit
//           </Button>
//         </Form>
//       </Modal.Body>
//     </Modal>
//   );
// }

// export default AddProductModal;



import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import api from "../../utils/BaseUrl.js";
import { toast } from "react-toastify";


function AddProductModal({ show, handleClose }) {
  const [formData, setFormData] = useState({
    title: "",
    genre: "",
    author: "",
    price: "",
    description: "",
  });
  const [file, setFile] = useState(null); // store selected image file

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };


const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const token = localStorage.getItem("token");

    // Create FormData
    const data = new FormData();
    data.append("title", formData.title);
    data.append("genre", formData.genre);
    data.append("author", formData.author);
    data.append("price", formData.price);
    data.append("description", formData.description);
    if (file) {
      data.append("image", file); // 👈 must match multer field name
    }

    // ✅ send "data" not "formData"
    await api.post("/seller/add", data, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });

      toast.success("📚 Book added successfully! ✅");
      handleClose();
    } catch (error) {
      console.error("Error adding product:", error);
      toast.error(error.response?.data?.message || "❌ Failed to add book");
    }
  };



  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add New Book</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control type="text" name="title" onChange={handleChange} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Genre</Form.Label>
            <Form.Control type="text" name="genre" onChange={handleChange} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Author</Form.Label>
            <Form.Control type="text" name="author" onChange={handleChange} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Price</Form.Label>
            <Form.Control type="number" name="price" onChange={handleChange} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control as="textarea" rows={3} name="description" onChange={handleChange} required />
          </Form.Group>

          {/* 👇 Add Image Upload Field */}
          <Form.Group className="mb-3">
            <Form.Label>Book Image</Form.Label>
            <Form.Control type="file" accept="image/*" onChange={handleFileChange} />
          </Form.Group>

          <Button type="submit" variant="success" className="w-100">
            Submit
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

export default AddProductModal;
