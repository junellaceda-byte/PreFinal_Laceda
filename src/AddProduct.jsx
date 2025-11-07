import React, { useState } from "react";
import "./AddProduct.css";

function AddProduct({ onAddProduct, onAddFeaturedItem }) {
  const [image, setImage] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [type, setType] = useState("product");
  const [error, setError] = useState("");
  const [preview, setPreview] = useState("");

  const handleImageChange = (value) => {
    setImage(value.trim());

    if (value.startsWith("http://") || value.startsWith("https://")) {
      setPreview(value);
    } else if (value.startsWith("/")) {
      setPreview(`${process.env.PUBLIC_URL}${value}`);
    } else {
      setPreview("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!image || !name || !description || !price || !stock) {
      setError("⚠️ Please fill in all fields before submitting.");
      return;
    }

    const newItem = {
      id: Date.now(),
      image: image.trim(),
      name: name.trim(),
      description: description.trim(),
      price: parseFloat(price),
      stock: parseInt(stock, 10),
    };

    if (type === "featured" && onAddFeaturedItem) {
      onAddFeaturedItem(newItem);
    } else {
      onAddProduct(newItem);
    }

    setImage("");
    setName("");
    setDescription("");
    setPrice("");
    setStock("");
    setPreview("");
    setError("");
    setType("product");
  };

  return (
    <div className="add-product-container">
      <h2>Add New Item</h2>

      <form className="add-product-form" onSubmit={handleSubmit}>
        <label>
          Add as:
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="product">Regular Product</option>
            <option value="featured">Featured Item</option>
          </select>
        </label>

        <input
          type="text"
          placeholder="Image (e.g. /51369.jpg or https://...)"
          value={image}
          onChange={(e) => handleImageChange(e.target.value)}
        />

        {preview && (
          <div className="image-preview">
            <img src={preview} alt="Preview" onError={() => setPreview("")} />
          </div>
        )}

        <input
          type="text"
          placeholder="Item Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price (₱)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="number"
          placeholder="Stock Quantity"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
        />

        {error && <p className="error-message">{error}</p>}

        <button type="submit" className="add-btn">
          Add Item
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
