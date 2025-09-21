'use client'
import React, { useContext } from "react";
import Slider from "react-slick";
import { ContextBlinkit } from "../ContextApi";
import { FaIndianRupeeSign } from "react-icons/fa6";


function CartCarousel() {
    const {Cart} = useContext(ContextBlinkit)
  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay:true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
  return (
    <div className="slider-container">
      <Slider {...settings}>
        {Cart.length>=1 ? 
         Cart.map((items,index)=>{
             return(
                <div key={index}>
                  <div className="flex gap-4">
                    <div className="border h-[60px] rounded p-2">
                    <img src={items.ProductImage} alt=""  className="w-[50px] h-[50px]"/>
                    </div>
                     <div>
                        <p className="text-[12px] text-neutral-800">{items.ProductDescription}</p>
                        <p className="text-[14px] text-stone-600">{items.ProductQuantity}ml</p>
                        <div className="flex  items-center">
                        
                        <FaIndianRupeeSign  className="text-[14px] font-bold"/>
                        <h5 className="font-bold">{items.ProductPrice}</h5>
                        </div>

                     </div>
                  </div>
              </div>
             )
         })
        :
        'please wait a monemt..'
        }
        
        
      </Slider>
    </div>
  );
}

export default CartCarousel;
