import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import ImageSlider from "./ImageSlider";
import ProductBox from "./ProductBox";
import FeaturedBox from "./FeaturedBox";
import Checkout from "./Checkout";
import AddProduct from "./AddProduct";
import ProductDetails from "./ProductDetails";

import img1 from "./assets/Watch1.avif";
import img2 from "./assets/Watch2.avif";
import img3 from "./assets/Watch3.avif";
import img4 from "./assets/Watch4.avif";
import img5 from "./assets/Watch5.avif";
import img6 from "./assets/Watch6.avif";
import img7 from "./assets/Watch7.avif";
import img8 from "./assets/Watch8.avif";
import img9 from "./assets/Watch9.avif";
import img10 from "./assets/Watch10.avif";
import img11 from "./assets/Watch11.avif";
import img12 from "./assets/Watch12.avif";
import img13 from "./assets/Watch13.avif";
import img14 from "./assets/Watch14.avif";
import img15 from "./assets/FeatItem.avif";
import "./App.css";

function App() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutMessage, setCheckoutMessage] = useState("");
  const [resetTrigger, setResetTrigger] = useState(false);

  const [products, setProducts] = useState([
    { id: 1, image: img1, name: "G-Shock GA-010GB-1A9", price: 129.99, description: "Durable watch with shock resistance and water resistance up to 200m.", stock: 14 },
    { id: 2, image: img2, name: "Standard Chronograph EFB-710SG-1AV", price: 149.99, description: "Stylish two-tone EDIFICE wristwatch for motorsports lovers.", stock: 11 },
    { id: 3, image: img3, name: "3-Hand Analog EFV-160D-2AV", price: 79.99, description: "Refined EDIFICE timepiece with Clous de Paris pattern.", stock: 10 },
    { id: 4, image: img4, name: "Digital Sports Watch", price: 89.99, description: "Lightweight digital watch perfect for outdoor adventures.", stock: 22 },
    { id: 5, image: img5, name: "STANDARD MTP-B190D-1BV", price: 99.99, description: "Classic design, 50-meter water resistance.", stock: 18 },
    { id: 6, image: img6, name: "Luxury Chronograph", price: 199.99, description: "Premium multi-dial chronograph with leather strap.", stock: 22 },
    { id: 7, image: img7, name: "Minimalist Watch", price: 69.99, description: "Clean and modern design with stainless steel finish.", stock: 19 },
    { id: 8, image: img8, name: "Sport Digital Pro", price: 119.99, description: "Designed for athletes, with step counter and calorie tracker.", stock: 24 },
    { id: 9, image: img9, name: "Diver’s Pro", price: 159.99, description: "Water-resistant dive watch with luminous markers.", stock: 16 },
    { id: 10, image: img10, name: "Smart Fitness Band 2", price: 89.99, description: "Larger display and longer battery life.", stock: 12 },
    { id: 11, image: img11, name: "Carbon Series Watch", price: 179.99, description: "Rugged carbon-fiber design for durability and performance.", stock: 11 },
    { id: 12, image: img12, name: "Urban Series", price: 139.99, description: "Trendy design for daily wear with minimalist charm.", stock: 22 },
    { id: 13, image: img13, name: "Classic Heritage", price: 109.99, description: "Retro-inspired design that stands the test of time.", stock: 18 },
    { id: 14, image: img14, name: "MTP-VD01G-9EV", price: 109.99, description: "Gold for for Time is Money", stock: 15 },
  ]);

  const [featuredItems, setFeaturedItems] = useState([
    {
      id: 15,
      image: img15,
      name: "Limited Edition Chronograph",
      price: 249.99,
      description: "Premium limited-edition watch combining precision and bold design.",
      stock: 5,
    },
  ]);

  const sliderImages = [img2, img3, img5, img7, img9, img10];

  const handleQuantityChange = (product, change) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      const stock =
        featuredItems.find((f) => f.id === product.id)?.stock ||
        products.find((p) => p.id === product.id)?.stock ||
        0;

      if (change > 0 && existing && existing.quantity >= stock) return prev;
      if (change > 0 && !existing && stock <= 0) return prev;

      if (existing) {
        const newQty = existing.quantity + change;
        if (newQty <= 0) {
          return prev.filter((i) => i.id !== product.id);
        }
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: newQty } : i
        );
      }

      if (change > 0) {
        return [...prev, { ...product, quantity: 1 }];
      }

      return prev;
    });
  };

  const handleConfirmCheckout = (totalPrice) => {
    setProducts((prev) =>
      prev.map((prod) => {
        const cart = cartItems.find((c) => c.id === prod.id);
        return cart ? { ...prod, stock: Math.max(prod.stock - cart.quantity, 0) } : prod;
      })
    );

    setFeaturedItems((prev) =>
      prev.map((feat) => {
        const cart = cartItems.find((c) => c.id === feat.id);
        return cart ? { ...feat, stock: Math.max(feat.stock - cart.quantity, 0) } : feat;
      })
    );

    setCartItems([]);
    setShowCheckout(false);
    setCheckoutMessage(`✅ You checked out ₱${totalPrice.toFixed(2)} worth of items`);
    setResetTrigger((prev) => !prev);
    setTimeout(() => setCheckoutMessage(""), 2500);
  };

  const handleAddProduct = (newProduct, isFeatured = false) => {
    if (isFeatured) {
      setFeaturedItems((prev) => [...prev, newProduct]);
    } else {
      setProducts((prev) => [...prev, newProduct]);
    }
    navigate("/");
  };

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="app-container">
            {totalQuantity > 0 && (
              <button
                className="floating-checkout-btn"
                onClick={() => setShowCheckout(true)}
              >
                🛒 {totalQuantity} item(s)
              </button>
            )}
            {checkoutMessage && <div className="floating-message">{checkoutMessage}</div>}

            {showCheckout && (
              <Checkout
                cartItems={cartItems}
                onConfirm={handleConfirmCheckout}
                onClose={() => setShowCheckout(false)}
              />
            )}

            <div className="top-section">
              <ImageSlider images={sliderImages} />

              <div className="overlay-section">
                <div className="featured-left">
                  {featuredItems.map((item) => (
                    <FeaturedBox
                      key={item.id}
                      product={item}
                      onQuantityChange={(change) =>
                        handleQuantityChange(item, change)
                      }
                      resetTrigger={resetTrigger}
                    />
                  ))}
                </div>

                <div className="product-list-right">
                  {products.map((item) => (
                    <ProductBox
                      key={item.id}
                      product={item}
                      onQuantityChange={(change) =>
                        handleQuantityChange(item, change)
                      }
                      resetTrigger={resetTrigger}
                    />
                  ))}
                </div>
              </div>
            </div>

            <button
              className="add-product-btn"
              onClick={() => navigate("/add-product")}
            >
              ➕ Add Product / Featured Item
            </button>
          </div>
        }
      />

      <Route
        path="/add-product"
        element={<AddProduct onAddProduct={handleAddProduct} />}
      />

      <Route path="/product/:id" element={<ProductDetails />} />
    </Routes>
  );
}

export default App;
