// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import ProductCard from "../Components/Buyer/Products/ProductCard";
// import CartNav from "../Pages/CartNav.jsx";
// import Footer from "../Components/Buyer/Footer/Footer";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import Pagination from "@mui/material/Pagination";
// import Stack from "@mui/material/Stack";

// function CartPage() {
//   const [cart, setCart] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 8; 
//   const token = localStorage.getItem("token");

//   const fetchCart = async () => {
//     try {
//       const res = await axios.get("http://localhost:4000/api/buyer/cart", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setCart(res.data.cart || []);
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to fetch cart");
//     }
//   };

//   useEffect(() => {
//     fetchCart();
//   }, []);

//   const handleRemoveFromCart = async (bookId) => {
//     try {
//       await axios.delete(`http://localhost:4000/api/buyer/cart/${bookId}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setCart((prev) => prev.filter((item) => item.book._id !== bookId));
//       toast.success("Book removed from cart");
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to remove book");
//     }
//   };

//   const handleAddToWishlist = async (bookId) => {
//     try {
//       const res = await axios.post(
//         `http://localhost:4000/api/buyer/wishlist/${bookId}`,
//         {},
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       toast.success(res.data.message);
//     } catch (err) {
//       console.error(err);
//       toast.error(err.response?.data?.message || "Failed to add to wishlist");
//     }
//   };

//   // Pagination
//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentCartItems = cart.slice(indexOfFirstItem, indexOfLastItem);
//   const totalPages = Math.ceil(cart.length / itemsPerPage);

//   const handlePageChange = (event, value) => {
//     setCurrentPage(value);
//   };

//   return (
//     <div className="container" style={{ maxWidth: "1545px", padding: "0" }}>
//       <CartNav />
//       <div className="row" style={{ justifyContent: "center", marginBottom: "50px", marginTop: "50px", maxWidth: "1522px"}}>
//         {currentCartItems.length === 0 ? (
//           <p>Your cart is empty</p>
//         ) : (
//           currentCartItems.map((item) => item.book && (
//             <ProductCard
//               key={item._id}
//               product={item.book}
//               role="buyer"
//               onDelete={() => handleRemoveFromCart(item.book._id)}
//               onAddToWishlist={() => handleAddToWishlist(item.book._id)}
//               pageType="cart"
//             />
//           ))
//         )}
//       </div>

//       {totalPages > 1 && (
//         <Stack spacing={2} alignItems="center" marginBottom="15px" sx={{ marginTop: 4 }}>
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

// export default CartPage;





import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Buyer/Products/ProductCard";
import CartNav from "../Pages/CartNav.jsx";
import Footer from "../Components/Buyer/Footer/Footer";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

function CartPage() {
  const [cart, setCart] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const token = localStorage.getItem("token");

  // ✅ Fetch cart
  const fetchCart = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/buyer/cart", {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Filter out invalid entries (book = null)
      const validCart = (res.data.cart || []).filter((item) => item.book);
      setCart(validCart);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch cart");
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // ✅ Remove from cart
  const handleRemoveFromCart = async (bookId) => {
    try {
      await axios.delete(`http://localhost:4000/api/buyer/cart/${bookId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCart((prev) => prev.filter((item) => item.book._id !== bookId));
      toast.success("Book removed from cart");
    } catch (err) {
      console.error(err);
      toast.error("Failed to remove book");
    }
  };

  // ✅ Add to wishlist
  const handleAddToWishlist = async (bookId) => {
    try {
      const res = await axios.post(
        `http://localhost:4000/api/buyer/wishlist/${bookId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(res.data.message);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to add to wishlist");
    }
  };

  // ✅ Update quantity
  const handleUpdateQuantity = async (bookId, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      await axios.post(
        `http://localhost:4000/api/buyer/cart/${bookId}`,
        { quantity: newQuantity },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setCart((prevCart) =>
        prevCart.map((item) =>
          item.book._id === bookId
            ? { ...item, quantity: newQuantity }
            : item
        )
      );
    } catch (err) {
      console.error(err);
      toast.error("Failed to update quantity");
    }
  };

  // ✅ Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentCartItems = cart.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(cart.length / itemsPerPage);

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  return (
    <div className="container" style={{ maxWidth: "1545px", padding: "0" }}>
      <CartNav />
      <div
        className="row"
        style={{
          justifyContent: "center",
          marginBottom: "50px",
          marginTop: "50px",
          maxWidth: "1522px",
        }}
      >
        {currentCartItems.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          currentCartItems.map((item, index) => (
            <ProductCard
              key={`${item.book._id}-${index}`}
              product={item.book}
              role="buyer"
              onDelete={() => handleRemoveFromCart(item.book._id)}
              onAddToWishlist={() => handleAddToWishlist(item.book._id)}
              pageType="cart"
              quantity={item.quantity}
              onUpdateQuantity={handleUpdateQuantity}
            />
          ))
        )}
      </div>

      {totalPages > 1 && (
        <Stack
          spacing={2}
          alignItems="center"
          marginBottom="15px"
          sx={{ marginTop: 4 }}
        >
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

export default CartPage;
