import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "./heroSlider.css";
import { Link } from "react-router-dom";

function HeroSlider() {
  return (
    <div className="hero">
      <div className="container">
        <Swiper
          loop={true} // هنا
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          modules={[Pagination, Autoplay]}
          className="mySwiper"
        >
          <SwiperSlide>
            <div className="content">
              <h4>Introducing the new</h4>
              <h3>
                Microsoft Xbox
                <br />
                360 Controller
              </h3>
              <p>Windows Xp/10/7/8 ps3,Tv Box</p>
              <Link to="/" className="btn">
                Shop now
              </Link>
            </div>
            <img src="/img/banner_hero1.jpg" alt="Banner" />
          </SwiperSlide>

          <SwiperSlide>
            <div className="content">
              <h4>Introducing the new</h4>
              <h3>
                Microsoft Xbox
                <br />
                360 Controller
              </h3>
              <p>Windows Xp/10/7/8 ps3,Tv Box</p>
              <Link to="/" className="btn">
                Shop now
              </Link>
            </div>
            <img src="/img/banner_hero2.jpg" alt="Banner" />
          </SwiperSlide>

          <SwiperSlide>
            <div className="content">
              <h4>Introducing the new</h4>
              <h3>
                Microsoft Xbox
                <br />
              </h3>
              <p>
                Windows Xp/10/7/8 ps3,Tv Box
                <br />
                360 Controller
              </p>
              <Link to="/" className="btn">
                Shop now
              </Link>
            </div>
            <img src="/img/banner_hero3.jpg" alt="Banner" />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
}

export default HeroSlider;
