
// import React from 'react';
// import Card from 'react-bootstrap/Card';
// import ListGroup from 'react-bootstrap/ListGroup';
// import Button from 'react-bootstrap/Button';
// import "./Products.css";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// function ProductCard({ 
//   product, 
//   role, 
//   onEdit, 
//   onDelete, 
//   onAddToWishlist, 
//   onAddToCart, 
//   pageType = "products", // default
//   quantity = 1,
//   onUpdateQuantity // callback from parent
// }) {

//   const getImageUrl = () => {
//     if (!product?.image) return "/placeholder.png";
//     if (product.image.startsWith("http")) return product.image;
//     return `http://localhost:4000${product.image}`;
//   };

//   return (
//     <Card style={{ width: '20rem', margin: '5px' }}>
//       <Card.Img
//         variant="top"
//         src={getImageUrl()}
//         alt={product.title}
//         style={{ height: '250px', objectFit: 'contain', padding: '10px' }}
//       />
//       <Card.Body>
//         <Card.Title>{product?.title || "Untitled"}</Card.Title>
//         <Card.Text>{product?.description || "No description available"}</Card.Text>
//       </Card.Body>
//       <ListGroup className="list-group-flush">
//         <ListGroup.Item><strong>Author:</strong> {product?.author || "Unknown"}</ListGroup.Item>
//         <ListGroup.Item><strong>Genre:</strong> {product?.genre || "N/A"}</ListGroup.Item>
//         <ListGroup.Item><strong>Price:</strong> ₹{product?.price || "0"}</ListGroup.Item>

//         {pageType === "cart" && (
//           <ListGroup.Item>
//             <strong>Quantity:</strong>
//             <Button
//               size="sm"
//               variant="secondary"
//               onClick={() => onUpdateQuantity(product._id, quantity - 1)}
//               style={{ marginLeft: "10px", marginRight: "5px", backgroundColor: "snow", color: "black" }}
//             >
//               -
//             </Button>
//             {quantity}
//             <Button
//               size="sm"
//               variant="secondary"
//               onClick={() => onUpdateQuantity(product._id, quantity + 1)}
//               style={{ marginLeft: "5px",backgroundColor: "snow", color: "black" }}
//             >
//               +
//             </Button>
//           </ListGroup.Item>
//         )}

//       </ListGroup>
//       <Card.Body>
//         {role === "seller" ? (
//           <>
//             <Button variant="warning" onClick={() => onEdit(product)}>Edit</Button>{' '}
//             <Button variant="danger" onClick={() => onDelete(product._id)}>Delete</Button>
//           </>
//         ) : (
//           <div className="cart">
//             {pageType === "wishlist" && (
//               <>
//                 <Button variant="danger" onClick={() => onDelete(product._id)}>Remove</Button>
//                 <Button 
//                   variant="success" 
//                   style={{ marginLeft: "5px" }} 
//                   onClick={() => onAddToCart(product._id)}
//                 >
//                   Add to Cart
//                 </Button>
//               </>
//             )}

//             {pageType === "cart" && (
//               <>
//                 <Button variant="danger" onClick={() => onDelete(product._id)}>Remove</Button>
//                 <Button 
//                   variant="primary" 
//                   style={{ marginLeft: "5px" }} 
//                   onClick={() => onAddToWishlist(product._id)}
//                 >
//                   Add to Wishlist
//                 </Button>
//               </>
//             )}

//             {pageType === "products" && (
//               <>
//                 <Button variant="primary" onClick={() => onAddToWishlist(product._id)}>Add to Wishlist</Button>
//                 <Button 
//                   variant="success" 
//                   style={{ marginLeft: "5px" }} 
//                   onClick={() => onAddToCart(product._id)}
//                 >
//                   Add to Cart
//                 </Button>
//               </>
//             )}
//           </div>
//         )}
//       </Card.Body>
//     </Card>
//   );
// }

// export default ProductCard;



import React from 'react';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import Button from 'react-bootstrap/Button';
import "./Products.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Products.css";

function ProductCard({ 
  product, 
  role, 
  onEdit, 
  onDelete, 
  onAddToWishlist, 
  onAddToCart, 
  pageType = "products", // default
  quantity = 1,
  onUpdateQuantity // callback from parent
}) {

  const getImageUrl = () => {
    if (!product?.image) return "/placeholder.png";
    if (product.image.startsWith("http")) return product.image;
    return `http://localhost:4000${product.image}`;
  };

  return (
    <Card className="product-card">
      {/* Product Image */}
      <Card.Img
        variant="top"
        src={getImageUrl()}
        alt={product.title}
        className="product-img"
      />

      {/* Product Details */}
      <Card.Body className="d-flex flex-column">
        <Card.Title>{product?.title || "Untitled"}</Card.Title>
        <Card.Text className="product-description">
          {product?.description || "No description available"}
        </Card.Text>
      </Card.Body>

      {/* Info Section */}
      <ListGroup className="list-group-flush">
        <ListGroup.Item><strong>Author:</strong> {product?.author || "Unknown"}</ListGroup.Item>
        <ListGroup.Item><strong>Genre:</strong> {product?.genre || "N/A"}</ListGroup.Item>
        <ListGroup.Item><strong>Price:</strong> ₹{product?.price || "0"}</ListGroup.Item>

        {pageType === "cart" && (
          <ListGroup.Item>
            <strong>Quantity:</strong>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => onUpdateQuantity(product._id, quantity - 1)}
              className="qty-btn"
            >
              -
            </Button>
            {quantity}
            <Button
              size="sm"
              variant="secondary"
              onClick={() => onUpdateQuantity(product._id, quantity + 1)}
              className="qty-btn"
            >
              +
            </Button>
          </ListGroup.Item>
        )}
      </ListGroup>

      {/* Actions */}
      <Card.Body className="d-flex justify-content-between flex-wrap mt-auto">
        {role === "seller" ? (
          <>
            <Button variant="warning" onClick={() => onEdit(product)}>Edit</Button>
            <Button variant="danger" onClick={() => onDelete(product._id)}>Delete</Button>
          </>
        ) : (
          <div className="cart">
            {pageType === "wishlist" && (
              <>
                <Button variant="danger" onClick={() => onDelete(product._id)}>Remove</Button>
                <Button 
                  variant="success" 
                  className="ms-2"
                  onClick={() => onAddToCart(product._id)}
                >
                  Add to Cart
                </Button>
              </>
            )}

            {pageType === "cart" && (
              <>
                <Button variant="danger" onClick={() => onDelete(product._id)}>Remove</Button>
                <Button 
                  variant="primary" 
                  className="ms-2"
                  onClick={() => onAddToWishlist(product._id)}
                >
                  Add to Wishlist
                </Button>
              </>
            )}

            {pageType === "products" && (
              <>
                <Button variant="primary" onClick={() => onAddToWishlist(product._id)}>Add to Wishlist</Button>
                <Button 
                  variant="success" 
                  className="ms-2"
                  onClick={() => onAddToCart(product._id)}
                >
                  Add to Cart
                </Button>
              </>
            )}
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
