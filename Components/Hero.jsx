import React from "react";
import "../Css/hero.css";
const Hero = () => {
  return (
    <>
      <section>
        <div className="hero-img"></div>
        <div className="container">
          <div className="hero-upr-container">
            <div className="hero-img-div">
              <img
                className="hero-image"
                // style={{ width: "450px" }}
                src="../src/assets/hero-2.png"
                alt=""
              />
            </div>
            <div className="hero-text-div">
              <h1>
                NEW <br /> BURGER <br />
                WITH CHESSE{" "}
              </h1>
              <h6>
                Welcome to our store we provide worlds best burgers. we make
                more than hunderes type of burgers.that you will like very much
                order it t now.{" "}
              </h6>
              <button className="hero-btn">ORDER NOW</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
