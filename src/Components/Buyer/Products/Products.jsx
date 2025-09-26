// import React, { useEffect, useState } from 'react';
// import ProductCard from './ProductCard'; 
// import 'bootstrap/dist/css/bootstrap.min.css';
// import Pagination from '@mui/material/Pagination';
// import Stack from '@mui/material/Stack';
// import axios from 'axios';
// import {  toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// function Products() {
//   const [products, setProducts] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 8;

//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentProducts = products.slice(indexOfFirstItem, indexOfLastItem);
//   const totalPages = Math.ceil(products.length / itemsPerPage);

//   const token = localStorage.getItem("token");

//   // Fetch all books
//   useEffect(() => {
//     const fetchBooks = async () => {
//       try {
//         const res = await axios.get("http://localhost:4000/api/books/getAllBooks");
//         setProducts(res.data.books); // backend sends { success, books }
//       } catch (error) {
//         console.error("Error fetching books:", error);
//         toast.error(error.response?.data?.message || "Failed to fetch books");
//       }
//     };

//     fetchBooks();
//   }, []);

//   // Add book to wishlist
//   const handleAddToWishlist = async (bookId) => {
//     try {
//       const res = await axios.post(
//         `http://localhost:4000/api/buyer/wishlist/${bookId}`,
//         {},
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       toast.success(res.data.message || "Added to wishlist");
//     } catch (err) {
//       console.error("Add to Wishlist Error:", err.response?.data || err.message);
//       toast.error(err.response?.data?.message || "Failed to add to wishlist");
//     }
//   };
// // Add to cart
// const handleAddToCart = async (bookId) => {
//   try {
//     if (!token) return toast.error("You must be logged in!");

//     const res = await axios.post(
//       `http://localhost:4000/api/buyer/cart/${bookId}`,
//       { quantity: 1 }, // <-- important
//       { headers: { Authorization: `Bearer ${token}` } }
//     );

//     toast.success(res.data.message || "Added to cart");
//   } catch (err) {
//     console.error("Add to Cart Error:", err.response?.data || err.message);
//     toast.error(err.response?.data?.message || "Failed to add to cart");
//   }
// };


//   const handlePageChange = (event, value) => {
//     setCurrentPage(value);
//   };

//   return (
//     <div className="container my-4">
//       <div className="row">
//         {currentProducts.map((product) => (
//           <ProductCard
//             key={product._id}
//             product={product}
//             role="buyer"
//             onAddToWishlist={handleAddToWishlist}
//             onAddToCart={handleAddToCart}
//             pageType="products"
//           />
//         ))}

//         <Stack spacing={2} alignItems="center" sx={{ marginTop: 4 }}>
//           <Pagination
//             count={totalPages}
//             page={currentPage}
//             onChange={handlePageChange}
//             color="primary"
//             variant="outlined"
//           />
//         </Stack>
//       </div>
   
//     </div>
//   );
// }

// export default Products;



import React, { useEffect, useState } from 'react';
import ProductCard from './ProductCard'; 
import 'bootstrap/dist/css/bootstrap.min.css';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import axios from 'axios';
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = products.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(products.length / itemsPerPage);

  const token = localStorage.getItem("token");

  // Fetch all books
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/books/getAllBooks");
        setProducts(res.data.books); // backend sends { success, books }
      } catch (error) {
        console.error("Error fetching books:", error);
        toast.error(error.response?.data?.message || "Failed to fetch books");
      }
    };

    fetchBooks();
  }, []);

  // Add book to wishlist
  const handleAddToWishlist = async (bookId) => {
    try {
      const res = await axios.post(
        `http://localhost:4000/api/buyer/wishlist/${bookId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(res.data.message || "Added to wishlist");
    } catch (err) {
      console.error("Add to Wishlist Error:", err.response?.data || err.message);
      toast.error(err.response?.data?.message || "Failed to add to wishlist");
    }
  };

  // Add to cart
  const handleAddToCart = async (bookId) => {
    try {
      if (!token) return toast.error("You must be logged in!");

      const res = await axios.post(
        `http://localhost:4000/api/buyer/cart/${bookId}`,
        { quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success(res.data.message || "Added to cart");
    } catch (err) {
      console.error("Add to Cart Error:", err.response?.data || err.message);
      toast.error(err.response?.data?.message || "Failed to add to cart");
    }
  };

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  return (
    <div className="container my-4">
      <div className="row g-3">
        {currentProducts.map((product) => (
          <div key={product._id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <ProductCard
              product={product}
              role="buyer"
              onAddToWishlist={handleAddToWishlist}
              onAddToCart={handleAddToCart}
              pageType="products"
            />
          </div>
        ))}
      </div>

      <Stack spacing={2} alignItems="center" sx={{ marginTop: 4 }}>
        <Pagination
          count={totalPages}
          page={currentPage}
          onChange={handlePageChange}
          color="primary"
          variant="outlined"
        />
      </Stack>
    </div>
  );
}

export default Products;
