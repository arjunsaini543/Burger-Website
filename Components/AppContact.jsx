import "../Css/appcontact.css";

const AppContact = () => {
  return (
    <>
      <section>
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
                src="../src/assets/appstore.png"
                alt=""
              />
              <img
                style={{ width: "300px", padding: "1rem" }}
                src="../src/assets/googleplay.png"
                alt=""
              />
            </div>
            <div className="shop-image">
              <img
                className="e-shop-img"
                src="../src/assets/e-shop.png"
                alt=""
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AppContact;
