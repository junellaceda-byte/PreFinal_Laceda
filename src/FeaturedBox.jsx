import React, { useEffect, useState } from "react";
import "./FeaturedBox.css";

const FeaturedBox = ({ product, onQuantityChange, resetTrigger }) => {
  const [quantity, setQuantity] = useState(0);

  useEffect(() => {
    setQuantity(0);
  }, [resetTrigger]);

  const handleAdd = () => {
    if (product.stock > quantity) {
      setQuantity((prev) => prev + 1);
      onQuantityChange(1);
    }
  };

  const handleMinus = () => {
    if (quantity > 0) {
      setQuantity((prev) => prev - 1);
      onQuantityChange(-1);
    }
  };

  return (
    <div className="featured-box">
      <h2 className="featured-title">Featured Item</h2>
      <div className="featured-image-container">
        <img src={product.image} alt={product.name} className="featured-image" />
      </div>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p className="price">₱{product.price.toFixed(2)}</p>
      <p className="stock">Stock left: {product.stock - quantity}</p>

      <div className="quantity-controls">
        <button onClick={handleMinus} disabled={quantity <= 0}>−</button>
        <span>{quantity}</span>
        <button onClick={handleAdd} disabled={product.stock <= quantity}>+</button>
      </div>
    </div>
  );
};

export default FeaturedBox;
