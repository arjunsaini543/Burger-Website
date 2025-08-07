import "../Css/checkout.css";
import { useOutletContext } from "react-router-dom";
import menu_items from "../public/menu.js";
const Checkout = () => {
  const { itemcount, handleAdd, handleRemove } = useOutletContext();
  const product = menu_items.filter((item) => itemcount[id]);
  const gettotalprice = () => {
    return product.reduce(
      (total, item) => total + item.price * itemcount[item.id]
    );
  };
  return (
    <>
      <div className="container">
        <h1>Checkout</h1>
        {product.length === 0 ? (
          <p>checkout is empty</p>
        ) : (
          <>
            {product.map((item, i) => (
              <div className="checkout-contaienr"></div>
            ))}
          </>
        )}
      </div>
    </>
  );
};

export default Checkout;
