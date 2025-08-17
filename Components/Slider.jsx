import "../Css/slider.css";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation } from "swiper/modules";

const Slider = () => {
  return (
    <section className="slider-section mt-5 ">
      <Swiper
        pagination={{ type: "fraction" }}
        navigation={true}
        modules={[Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
          <div className="slide-content">
            <img src="../src/assets/review-author-1.jpg" alt="" />
            <div className="slide-text">
              <h1>Max steel</h1>
              <p>
                Experience the juiciest burgers with top ingredients. Taste that
                brings everyone together. This was the best burger of my life i
                have eat.it was so much deliciesand it was a little bit spicy
                and juicy that make is best burger i sugeest you to have a
                burger from his store.
              </p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="slide-content">
            <img src="../src/assets/review-author-2.jpg" alt="" />
            <div className="slide-text">
              <h1>Lucy</h1>
              <p>
                Experience the juiciest burgers with top ingredients. Taste that
                brings everyone together. This was the best burger of my life i
                have eat.it was so much deliciesand it was a little bit spicy
                and juicy that make is best burger i sugeest you to have a
                burger from his store.
              </p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="slide-content">
            <img src="../src/assets/review-author-3.jpg" alt="" />
            <div className="slide-text">
              <h1>Davidson</h1>
              <p>
                Experience the juiciest burgers with top ingredients. Taste that
                brings everyone together. This was the best burger of my life i
                have eat.it was so much deliciesand it was a little bit spicy
                and juicy that make is best burger i sugeest you to have a
                burger from his store.
              </p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="slide-content">
            <img src="../src/assets/review-author-5.jpg" alt="" />
            <div className="slide-text">
              <h1>Elisa</h1>
              <p>
                Experience the juiciest burgers with top ingredients. Taste that
                brings everyone together. This was the best burger of my life i
                have eat.it was so much deliciesand it was a little bit spicy
                and juicy that make is best burger i sugeest you to have a
                burger from his store.
              </p>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>
  );
};

export default Slider;
