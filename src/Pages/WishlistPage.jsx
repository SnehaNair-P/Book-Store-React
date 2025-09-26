
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import ProductCard from "../Components/Buyer/Products/ProductCard";
// import WishlistNav from "../Pages/WishlistNav.jsx";
// import Footer from "../Components/Buyer/Footer/Footer";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import Pagination from "@mui/material/Pagination";
// import Stack from "@mui/material/Stack";

// function WishlistPage() {
//   const [wishlist, setWishlist] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 8; 
//   const token = localStorage.getItem("token");

//   // Fetch wishlist items
//   const fetchWishlist = async () => {
//     try {
//       const res = await axios.get("http://localhost:4000/api/buyer/wishlist", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setWishlist(res.data.wishlist || []);
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to load wishlist");
//     }
//   };

//   useEffect(() => {
//     fetchWishlist();
//   }, []);

//   // Remove from wishlist
//   const handleRemoveFromWishlist = async (bookId) => {
//     try {
//       await axios.delete(
//         `http://localhost:4000/api/buyer/wishlist/${bookId}`,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setWishlist((prev) => prev.filter((item) => item.bookID._id !== bookId));
//       toast.success("Removed from wishlist");
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to remove from wishlist");
//     }
//   };

//   // Add to cart
//   const handleAddToCart = async (bookId, qty = 1) => {
//     try {
//       const res = await axios.post(
//         `http://localhost:4000/api/buyer/cart/${bookId}`,
//         { quantity: qty },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       toast.success(res.data.message || "Added to cart");
//     } catch (err) {
//       console.error(err);
//       toast.error(err.response?.data?.message || "Failed to add to cart");
//     }
//   };

//   // Pagination logic
//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentWishlistItems = wishlist.slice(indexOfFirstItem, indexOfLastItem);
//   const totalPages = Math.ceil(wishlist.length / itemsPerPage);

//   const handlePageChange = (event, value) => {
//     setCurrentPage(value);
//   };

//   return (
//     <div className="container" style={{ maxWidth: "1545px", padding: "0" }}>
//       <WishlistNav />

//       <div
//         className="d-flex flex-wrap"
//         style={{ justifyContent: "center", marginTop: "50px", marginBottom: "50px",  maxWidth: "1545px" }}
//       >
//         {currentWishlistItems.length === 0 ? (
//           <p>Your wishlist is empty</p>
//         ) : (
//           currentWishlistItems.map((item) =>
//             item.bookID && (
//               <ProductCard
//                 key={item._id}
//                 product={item.bookID}
//                 role="buyer"
//                 onDelete={() => handleRemoveFromWishlist(item.bookID._id)}
//                 onAddToCart={() => handleAddToCart(item.bookID._id, 1)}
//                 pageType="wishlist"
//               />
//             )
//           )
//         )}
//       </div>

//       {totalPages > 1 && (
//         <Stack spacing={2} alignItems="center" sx={{ marginBottom: 4 }}>
//           <Pagination
//             count={totalPages}
//             page={currentPage}
//             onChange={handlePageChange}
//             color="primary"
//             variant="outlined"
//           />
//         </Stack>
//       )}

//       <Footer />
//     </div>
//   );
// }

// export default WishlistPage;




import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Buyer/Products/ProductCard";
import WishlistNav from "../Pages/WishlistNav.jsx";
import Footer from "../Components/Buyer/Footer/Footer";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

function WishlistPage() {
  const [wishlist, setWishlist] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; 
  const token = localStorage.getItem("token");

  // ✅ Fetch wishlist items safely
  const fetchWishlist = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/buyer/wishlist", {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Filter out null/invalid books
      const validWishlist = (res.data.wishlist || []).filter(
        (item) => item.bookID
      );

      setWishlist(validWishlist);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load wishlist");
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  // ✅ Remove from wishlist
  const handleRemoveFromWishlist = async (bookId) => {
    try {
      await axios.delete(
        `http://localhost:4000/api/buyer/wishlist/${bookId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Remove safely (skip nulls)
      setWishlist((prev) =>
        prev.filter((item) => item.bookID && item.bookID._id !== bookId)
      );

      toast.success("Removed from wishlist");
    } catch (err) {
      console.error(err);
      toast.error("Failed to remove from wishlist");
    }
  };

  // ✅ Add to cart
  const handleAddToCart = async (bookId, qty = 1) => {
    try {
      const res = await axios.post(
        `http://localhost:4000/api/buyer/cart/${bookId}`,
        { quantity: qty },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(res.data.message || "Added to cart");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to add to cart");
    }
  };

  // ✅ Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentWishlistItems = wishlist.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const totalPages = Math.ceil(wishlist.length / itemsPerPage);

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  return (
    <div className="container" style={{ maxWidth: "1545px", padding: "0" }}>
      <WishlistNav />

      <div
        className="d-flex flex-wrap"
        style={{
          justifyContent: "center",
          marginTop: "50px",
          marginBottom: "50px",
          maxWidth: "1545px",
        }}
      >
        {currentWishlistItems.length === 0 ? (
          <p>Your wishlist is empty</p>
        ) : (
          currentWishlistItems.map((item) => (
            item.bookID && (
              <ProductCard
                key={item._id}
                product={item.bookID}
                role="buyer"
                onDelete={() => handleRemoveFromWishlist(item.bookID._id)}
                onAddToCart={() => handleAddToCart(item.bookID._id, 1)}
                pageType="wishlist"
              />
            )
          ))
        )}
      </div>

      {totalPages > 1 && (
        <Stack spacing={2} alignItems="center" sx={{ marginBottom: 4 }}>
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={handlePageChange}
            color="primary"
            variant="outlined"
          />
        </Stack>
      )}

      <Footer />
    </div>
  );
}

export default WishlistPage;
