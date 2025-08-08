import React from "react";
import Product from "./product";
import "./slidepro.css";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";

import { Navigation, Autoplay } from "swiper/modules";

function SlidePros({ title, data = [] }) {
  return (
    <div className="slide_products slide">
      <div className="container">
        <div className="top_slide">
          <h2>{title}</h2>
          <p>smsmaksm ck ddk kd ksdjfh smsmaksm ck ddk kd ksdjfh</p>
        </div>

        {data.length > 0 ? (
          <Swiper
            slidesPerView={4}
            spaceBetween={20}
            loop={true}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            navigation={true}
            modules={[Navigation, Autoplay]}
            className="mySwiper"
          >
            {data.map((item) => (
              <SwiperSlide key={item.id}>
                <Product item={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <p>No related products found.</p>
        )}
      </div>
    </div>
  );
}

export default SlidePros;
