import React from "react";

import Navbar from "../Components/Navbar";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
// import Swiper and modules styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "../Sass/mySwiper.scss";
import Slider from "../Components/Slider";

const Hero = ({
  slide,
  setShowSearch,
  handleSelectedMovie,
  addWatchList,
  setShowMyList,
  user,
  handleLogout,
}) => {
  return (
    <div className="hero">
      <Navbar
        setShowSearch={setShowSearch}
        setShowMyList={setShowMyList}
        user={user}
        handleLogout={handleLogout}
      />

      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 7000, // 3 seconds
          disableOnInteraction: false, // keeps autoplay even after user interaction
        }}
        // pagination={{ clickable: true }}
        navigation={true}
        className="mySwiper"
      >
        {slide.map((item, idx) => {
          return (
            <SwiperSlide key={idx}>
              <Slider
                item={item}
                handleSelectedMovie={handleSelectedMovie}
                addWatchList={addWatchList}
              />
            </SwiperSlide>
          );
        })}
      </Swiper>
      {/* <div className="overlay"></div> */}
    </div>
  );
};

export default Hero;
