import React, { useState } from "react";
import "./Checkout.css";

function Checkout({ cartItems, onConfirm, onClose }) {
  const [showModal, setShowModal] = useState(true);
  const [checkedOut, setCheckedOut] = useState(false);

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    setShowModal(false);
    setCheckedOut(true);
    onConfirm(totalPrice);
    setTimeout(() => setCheckedOut(false), 3000);
  };

  return (
    <>
      {showModal && (
        <div className="modal-overlay" onClick={onClose}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2>🛒 Your Cart</h2>
            {cartItems.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              <>
                <ul className="cart-list">
                  {cartItems.map((item) => (
                    <li key={item.id}>
                      <img src={item.image} alt={item.name} />
                      <div>
                        <h4>{item.name}</h4>
                        <p>Qty: {item.quantity}</p>
                        <p>₱{(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <h3>Total: ₱{totalPrice.toFixed(2)}</h3>
                <button className="confirm-btn" onClick={handleCheckout}>
                  Confirm Checkout
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {checkedOut && (
        <div className="checkout-float">
          ✅ You checked out ₱{totalPrice.toFixed(2)}!
        </div>
      )}
    </>
  );
}

export default Checkout;
