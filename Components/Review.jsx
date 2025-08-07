import "../Css/review.css";

const Review = () => {
  return (
    <section>
      <div className="review-continr">
        <div className="review-div">
          <div className="review-img-div">
            <img
              className="review-img"
              src="./public/promotion/pro.png"
              alt="Burger Promotion"
            />
          </div>
          <div className="review-text-div">
            <h1 className="burger-heading">
              NOTHING BRINGS PEOPLE <br /> TOGETHER LIKE A GOOD <br /> BURGER
            </h1>

            <p className="burger-description">
              Semper lacus cursus porta primis ligula risus tempus and sagittis
              ipsum mauris lectus laoreet purus ipsum tempor enim ipsum porta
              justo integer ultrice aligula lectus aenean magna and pulvinar
              purus at pretium gravida
            </p>

            <ul className="burger-list">
              <li>
                Fringilla risus, luctus mauris orci auctor purus euismod pretium
                purus pretium ligula rutrum tempor sapien
              </li>
              <li>Quaerat sodales sapien euismod purus blandit</li>
              <li>
                Nemo ipsam egestas volute turpis dolores ut aliquam quaerat
                sodales sapien undo pretium a purus mauris
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="parallax-section"></div>
    </section>
  );
};

export default Review;
