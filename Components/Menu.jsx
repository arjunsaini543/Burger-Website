import { useOutletContext } from "react-router-dom";
import "../Css/menu.Css";
import menu_items from "../src/assets/menu.js";

const Menu = () => {
  const { itemcount, handleAdd, handleRemove } = useOutletContext(); // ✅ CALL the hook

  const handleWithAlert = (id) => {
    const wasincart = itemcount[id] || 0;
    handleAdd(id);
    if (wasincart === 0) {
      alert("✅ Your item is added to cart successfully!");
    }
  };

  return (
    <section>
      <div className="menu-text">
        <h1>OUR CRAZY BURGERS</h1>
        <h6>
          Welcome to our store. We provide the world's best burgers! We make
          more than <br />
          hundreds of types of burgers you will absolutely love.
        </h6>
      </div>

      <div className="container menu-upr-div">
        {menu_items.map((item, index) => {
          const count = itemcount[item.id] || 0; // ✅ Move count inside map

          return (
            <div className="menu-content" key={index}>
              <img
                className="menu-map-img"
                style={{
                  width: "250px",
                  borderRadius: "1rem",
                  padding: "10px",
                }}
                src={item.img}
                alt=""
              />

              <div className="text">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span key={i} className="star yellow">
                    ★
                  </span>
                ))}

                <h6>{item.name}</h6>
                <p>{item.detail}</p>
                <h5>${item.price}.00 </h5>

                {count === 0 ? (
                  <button
                    className="cart-btn"
                    onClick={() => handleWithAlert(item.id)} // ✅ Fix
                  >
                    <i className="fa-solid fa-cart-plus"></i> Add to cart
                  </button>
                ) : (
                  <div className="fooditemcounter">
                    <button
                      className="qty-btn"
                      onClick={() => handleRemove(item.id)}
                    >
                      <img src="./remove_icon_red.png" alt="-" />
                    </button>
                    <span className="count">{count}</span>
                    <button
                      className="qty-btn"
                      onClick={() => handleAdd(item.id)}
                    >
                      <img src="./add_icon_green.png" alt="+" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ADS */}
      <div className="ads-cont">
        <div className="ad-1">
          <h3>
            GET YOUR FREE <br /> CHEESE FRIES
          </h3>
          <button className="hero-btn">Learn More</button>
        </div>
        <div className="ad-2">
          <h3>
            GET YOUR FREE <br /> CHEESE FRIES
          </h3>
          <button className="hero-btn">Learn More</button>
        </div>
      </div>
    </section>
  );
};

export default Menu;
