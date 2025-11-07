import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./FeaturedBox.css";

const FeaturedBox = ({ product, onQuantityChange, resetTrigger }) => {
  const [quantity, setQuantity] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    setQuantity(0);
  }, [resetTrigger]);

  const handleAdd = (e) => {
    e.stopPropagation();
    if (product.stock > quantity) {
      setQuantity((prev) => prev + 1);
      onQuantityChange(1);
    }
  };

  const handleMinus = (e) => {
    e.stopPropagation();
    if (quantity > 0) {
      setQuantity((prev) => prev - 1);
      onQuantityChange(-1);
    }
  };

  const openDetails = () => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  return (
    <div className="featured-box" onClick={openDetails}>
      <h2 className="featured-title">Featured Item</h2>
      <div className="featured-image-container">
        <img src={product.image} alt={product.name} className="featured-image" />
      </div>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p className="price">₱{product.price.toFixed(2)}</p>
      <p className="stock">Stock left: {product.stock}</p>

      <div className="quantity-controls">
        <button onClick={handleMinus} disabled={quantity <= 0}>
          −
        </button>
        <span>{quantity}</span>
        <button onClick={handleAdd} disabled={product.stock <= quantity}>
          +
        </button>
      </div>
    </div>
  );
};

export default FeaturedBox;
