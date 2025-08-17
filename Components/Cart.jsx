import "../Css/cart.css";
import { Link, useOutletContext } from "react-router-dom";
import menu_items from "../src/assets/menu.js";

const Cart = () => {
  const { itemcount, handleAdd, handleRemove } = useOutletContext();

  const product = menu_items.filter((item) => itemcount[item.id]);

  const gettotalprice = () => {
    return product.reduce(
      (total, item) => total + item.price * itemcount[item.id],
      0
    );
  };

  return (
    <>
      <div className="cart-container">
        <h1 className="cart-heading">🛒 Your Cart</h1>
        {product.length === 0 ? (
          <p className="cart-empty-msg">Your cart is empty</p>
        ) : (
          <>
            <div className="cart-items-wrapper">
              {product.map((item, i) => (
                <div className="cart-item-card" key={i}>
                  <img className="cart-item-img" src={item.img} alt="" />
                  <div className="cart-item-info">
                    <h5 className="cart-item-name">{item.name}</h5>
                    <h6 className="cart-item-detail">{item.detail}</h6>
                    <h4 className="cart-item-price">${item.price}</h4>
                  </div>
                  <div className="cart-item-counter">
                    <button onClick={() => handleRemove(item.id)}>
                      <img src="./remove_icon_red.png" alt="-" />
                    </button>
                    <span>{itemcount[item.id]}</span>
                    <button onClick={() => handleAdd(item.id)}>
                      <img src="./add_icon_green.png" alt="+" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <hr className="cart-divider" />
            <div className="cart-total-section">
              <h4 className="cart-total">
                Total: ${gettotalprice().toFixed(2)}
              </h4>
              <Link to="/checkout">
                <button className="cart-checkout-btn">Checkout Now</button>
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Cart;
