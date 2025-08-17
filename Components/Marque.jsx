import "../Css/mrq.css";
import Marquee from "react-fast-marquee";

const Marque = () => {
  return (
    <div className="marquee-container">
      <Marquee speed={60} gradient={true}>
        <div className="marquee-item">
          <img src="../src/assets/brands/brand-11.png" alt="brand" />
        </div>
        <div className="marquee-item">
          <img src="../src/assets/brands/brand-12.png" alt="brand" />
        </div>
        <div className="marquee-item">
          <img src="../src/assets/brands/brand-13.png" alt="brand" />
        </div>
      </Marquee>
    </div>
  );
};

export default Marque;
