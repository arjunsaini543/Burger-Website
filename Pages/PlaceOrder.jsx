import React, { useState } from "react";
import "../Css/PlaceOrder.css";
import { useNavigate, useOutletContext } from "react-router-dom";
import menu_items from "../src/assets/menu.js";

const PlaceOrder = () => {
  const { itemcount } = useOutletContext();
  const navigate = useNavigate();

  // Only include items with quantity > 0
  const cartItems = menu_items.filter((item) => itemcount[item.id] > 0);

  // Calculate total price safely
  const getTotalPrice = () =>
    cartItems.reduce(
      (total, item) => total + item.price * (itemcount[item.id] || 0),
      0
    );

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "Cash on Delivery",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.address) {
      setMessage("❗ Please fill out all fields");
      return;
    }

    // Send order data to backend if needed
    console.log("Order Data:", { formData, cartItems });

    setMessage("✅ Order placed successfully!");
    setTimeout(() => {
      navigate("/home");
    }, 2000);
  };

  return (
    <div className="place-order-section">
      <h2>Place Your Order</h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <form className="place-order-form" onSubmit={handlePlaceOrder}>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            placeholder="Your full name"
            value={formData.name}
            onChange={handleChange}
          />

          <label>Phone:</label>
          <input
            type="tel"
            name="phone"
            placeholder="Mobile number"
            value={formData.phone}
            onChange={handleChange}
          />

          <label>Address:</label>
          <textarea
            name="address"
            placeholder="Delivery address"
            value={formData.address}
            onChange={handleChange}
          />

          <label>Payment Method:</label>
          <select
            name="payment"
            value={formData.payment}
            onChange={handleChange}
          >
            <option value="Cash on Delivery">Cash on Delivery</option>
            <option value="UPI">UPI</option>
            <option value="Credit Card">Credit Card</option>
          </select>

          <h4>Total: ${getTotalPrice().toFixed(2)}</h4>

          <button type="submit" className="submit-order-btn">
            🛒 Confirm Order
          </button>

          {message && <p className="order-msg">{message}</p>}
        </form>
      )}
    </div>
  );
};

export default PlaceOrder;
