import React from "react";
import Slider from "react-slick";

function SimpleSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay:true
  };
  return (
    <div className="slider-container">
      <Slider {...settings}>
        <div>
         <img src="https://scihospital.com/gurgaon/public/assets/images/banner1.webp" alt="" />
        </div>
        <div>
         <img src="https://scihospital.com/gurgaon/public/assets/images/slider3.webp" alt="" />
        </div>
        <div>
          <img src="https://scihospital.com/gurgaon/public/assets/images/banner2.webp" alt="" />
        </div>
        <div>
         <img src="https://scihospital.com/gurgaon/public/assets/images/slider3.webp" alt="" />
        </div>
        <div>
          <h3>5</h3>
        </div>
        <div>
          <h3>6</h3>
        </div>
      </Slider>
    </div>
  );
}

export default SimpleSlider;
