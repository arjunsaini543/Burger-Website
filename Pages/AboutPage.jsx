import "../Css/about.css";

const AboutPage = () => {
  return (
    <>
      <section>
        <div className="about-text">
          <h1>
            THE BURGER TASTE BETTER WHEN <br /> YOU EAT IT WITH YOUR FAMILY{" "}
          </h1>
          <h6>
            Welcome to our store we provide worlds best burgers. we make more
            than <br /> hunderes type of burgers.That you will like very much
            order it t now.{" "}
          </h6>
          <button className="hero-btn">Explore More</button>
        </div>

        <div className="container about-image-div">
          <img
            className="about-img"
            src="./public/about/about-img.jpg"
            alt=""
          />
        </div>
      </section>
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
      <div className="contner">
        <div className="div-shop">
          <div className="text-div">
            <h4>DOWNLOAD MOBILE APP </h4>
            <h1>SAVE UPTO 20%</h1>
            <h6>
              We make worlds best burger.if you want to <br /> have it order
              now.{" "}
            </h6>
            <img
              style={{ width: "300px", padding: "1rem" }}
              src="./public/shop/appstore.png"
              alt=""
            />
            <img
              style={{ width: "300px", padding: "1rem" }}
              src="./public/shop/googleplay.png"
              alt=""
            />
          </div>
          <div className="shop-image">
            <img className="e-shop-img" src="./public/shop/e-shop.png" alt="" />
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutPage;
