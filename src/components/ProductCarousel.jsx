import React from 'react'
import {headPhoneList} from '../constants/index'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useState } from 'react';



const ProductCarousel = ({addToCart}) => {
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay: true,
    autoplaySpeed: 1500,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
          dots: true
        }
      }
    ]
  };

    
  

  

  
  


  return (
    <div className='overflow-hidden w-[1120px] m-auto'>
      <div className='flex justify-between m-auto pt-10 pb-10'>
        <h2 className='font-poppins text-[40px] font-medium'>New Arrivals</h2>
        
      </div>
      <div>
        <Slider {...settings}>
        {headPhoneList.map((headphone) => (
          
          <div>
            <div style={{backgroundImage: `url(${headphone.img})`}} className='w-[262px] h-[349px] relative'>
              {/*<img src={headphone.img} alt="" className='w-[262px] h-[349px]'/>*/}
              <button 
              className='absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[210px] h-[40px] bg-black text-white rounded-lg mb-2'
              
              onClick={() => addToCart(headphone, headphone.id)}
              >Add to cart
              
              </button>
            
              
            </div>
            <div>
              <div className='flex items-center gap-1 w-[262px]'>
                <p className='font-inter text-sm font-semibold'>{headphone.rating}</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M6.53834 1.10997C6.70914 0.699319 7.29086 0.699318 7.46166 1.10996L8.99874 4.80556C9.07075 4.97868 9.23355 5.09696 9.42045 5.11194L13.4102 5.4318C13.8535 5.46734 14.0332 6.02059 13.6955 6.30993L10.6557 8.91378C10.5133 9.03576 10.4512 9.22715 10.4947 9.40952L11.4234 13.3028C11.5265 13.7354 11.0559 14.0773 10.6764 13.8455L7.26063 11.7592C7.10062 11.6615 6.89938 11.6615 6.73937 11.7592L3.32363 13.8455C2.94408 14.0773 2.47345 13.7354 2.57665 13.3028L3.50534 9.40952C3.54884 9.22715 3.48665 9.03576 3.34426 8.91378L0.304527 6.30993C-0.0332418 6.02059 0.14652 5.46734 0.589847 5.4318L4.57955 5.11194C4.76645 5.09696 4.92925 4.97868 5.00126 4.80556L6.53834 1.10997Z" fill="#343839"/>
                </svg>
              </div>
              <div className='w-[262px]'>
                <p className='font-inter text-base font-semibold'>{headphone.title}</p>
                <div className='flex'>
                  <p className='font-inter text-sm font-semibold gap-1'>$</p>
                  <p className='font-inter text-sm font-semibold pb-6'>{headphone.price}</p>
                </div>
                

              </div>
              

            </div>
          </div>
          
        ))}
        </Slider>

        
      </div>
      


      
    </div>
  );
}

export default ProductCarousel;