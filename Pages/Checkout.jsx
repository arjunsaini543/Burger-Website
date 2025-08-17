import "../Css/checkout.css";
import { useOutletContext, Link } from "react-router-dom";
import menu_items from "../src/assets/menu.js";

const Checkout = () => {
  const { itemcount, handleAdd, handleRemove } = useOutletContext();

  // Filter only products that have quantity > 0
  const cartItems = menu_items.filter((item) => itemcount[item.id] > 0);

  // Calculate total price
  const getTotalPrice = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * itemcount[item.id],
      0
    );
  };

  return (
    <div className="checkout-page">
      <h2 className="checkout-title">Checkout</h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <>
          <ul className="checkout-list">
            {cartItems.map((item) => (
              <li key={item.id} className="checkout-item fade-in">
                <img src={item.img} alt={item.name} className="checkout-img" />
                <div className="checkout-details">
                  <h5>{item.name}</h5>
                  <p>Quantity: {itemcount[item.id]}</p>
                  <p>Price: ${(item.price * itemcount[item.id]).toFixed(2)}</p>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => handleRemove(item.id)}
                >
                  ❌
                </button>
              </li>
            ))}
          </ul>

          <h4 className="checkout-total">
            Total: ${getTotalPrice().toFixed(2)}
          </h4>

          <Link to="/Order">
            <button className="place-order-btn">🛒 Place Order</button>
          </Link>
        </>
      )}
    </div>
  );
};

export default Checkout;
