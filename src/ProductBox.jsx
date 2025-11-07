import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./ProductBox.css";

function ProductBox({ product, onQuantityChange, resetTrigger }) {
  const [quantity, setQuantity] = useState(0);
  const { image, name, description, price, stock } = product;
  const navigate = useNavigate();

  useEffect(() => {
    setQuantity(0);
  }, [resetTrigger, stock]);

  const increase = (e) => {
    e.stopPropagation();
    if (quantity < stock) {
      setQuantity((prev) => prev + 1);
      onQuantityChange(1);
    }
  };

  const decrease = (e) => {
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
    <div
      className={`product-box ${stock === 0 ? "out-of-stock" : ""}`}
      onClick={openDetails}
    >
      <div className="image-container">
        <img src={image} alt={name} className="product-image" />
        <div className="quantity-controls">
          <button onClick={decrease} disabled={quantity <= 0}>
            −
          </button>
          <span className="quantity">{quantity}</span>
          <button onClick={increase} disabled={quantity >= stock}>
            +
          </button>
        </div>
      </div>

      <div className="product-info">
        <h3>{name}</h3>
        <p className="description">{description}</p>
        <p className="price">₱{price.toFixed(2)}</p>
        <p className="stock">
          {stock === 0 ? (
            <span className="no-stock">Out of stock</span>
          ) : (
            <>Stocks left: {stock}</>
          )}
        </p>
      </div>
    </div>
  );
}

export default ProductBox;
