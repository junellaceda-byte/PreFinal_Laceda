import React from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const product = location.state?.product;

  if (!product) {
    return (
      <div className="product-details">
        <p>Product not found.</p>
        <button onClick={() => navigate("/")}>← Back to Home</button>
      </div>
    );
  }

  return (
    <div className="product-details">
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back
      </button>
      <div className="details-container">
        <img src={product.image} alt={product.name} className="details-image" />
        <div className="details-info">
          <h2>{product.name}</h2>
          <p className="details-description">{product.description}</p>
          <p className="details-price">₱{product.price.toFixed(2)}</p>
          <p className="details-stock">Stocks left: {product.stock}</p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
