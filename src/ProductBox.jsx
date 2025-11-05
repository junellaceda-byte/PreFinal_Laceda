import React, { useState, useEffect } from "react";
import "./ProductBox.css";

function ProductBox({ product, onQuantityChange, resetTrigger }) {
  const [quantity, setQuantity] = useState(0);
  const { image, name, description, price, stock } = product;

  useEffect(() => {
    setQuantity(0);
  }, [resetTrigger, stock]);

  const increase = () => {
    if (quantity < stock) {
      setQuantity((prev) => prev + 1);
      onQuantityChange(1);
    }
  };

  const decrease = () => {
    if (quantity > 0) {
      setQuantity((prev) => prev - 1);
      onQuantityChange(-1);
    }
  };

  const isMinusDisabled = quantity === 0 || stock === 0;
  const isPlusDisabled = quantity >= stock || stock === 0;

  return (
    <div className={`product-box ${stock === 0 ? "out-of-stock" : ""}`}>
      <div className="image-container">
        <img src={image} alt={name} className="product-image" />
        <div className="quantity-controls">
          <button onClick={decrease} disabled={isMinusDisabled}>
            −
          </button>
          <span className="quantity">{quantity}</span>
          <button onClick={increase} disabled={isPlusDisabled}>
            +
          </button>
        </div>
      </div>

      <div className="product-info">
        <h3>{name}</h3>
        <p className="description">{description}</p>
        <p className="price">${price.toFixed(2)}</p>
        <p className="stock">
          {stock === 0 ? (
            <span className="no-stock">Out of stock</span>
          ) : (
            <>Stocks left: {stock - quantity}</>
          )}
        </p>
      </div>
    </div>
  );
}

export default ProductBox;
