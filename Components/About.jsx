import "../Css/about.css";

const About = () => {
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
            src="../src/assets/about/about-img.jpg"
            alt=""
          />
        </div>
      </section>
    </>
  );
};

export default About;
