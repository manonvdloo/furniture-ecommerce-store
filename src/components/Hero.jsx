import React from 'react'
import { couchsliderImg } from '../constants';


const Hero = () => {
  return (
    <section id='hero-slider'>
      <div className='w-full justify-center flex mt-5'>
        <div className='relative'>
          <img src={couchsliderImg} alt="" />
          <div className='hero-slider__arrow-left absolute left-10 top-1/2'>
            <div className='w-[52px] h-[52px] bg-white rounded-full flex justify-center items-center'>
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M6.66669 16H25.3334" stroke="#6C7275" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M6.66669 16L14.6667 24" stroke="#6C7275" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M6.66669 16L14.6667 8" stroke="#6C7275" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>
          <div className='hero-slider__arrow-right absolute right-10 top-1/2'>
            <div className='w-[52px] h-[52px] bg-white rounded-full flex justify-center items-center'>
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M6.66666 16H25.3333" stroke="#141718" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M17.3333 24L25.3333 16" stroke="#141718" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M17.3333 8L25.3333 16" stroke="#141718" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>
          <div className='hero-slider__navigation-dots absolute bottom-5 flex gap-3 left-1/2'>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" width="30" height="8" viewBox="0 0 30 8" fill="none">
                <rect width="30" height="8" rx="4" fill="#FEFEFE"/>
              </svg>
            </div>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="4" fill="#FEFEFE"/>
              </svg>
            </div>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="4" fill="#FEFEFE"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className='hero-title'>
        <div className='hero-title__margin-box w-[1120px] m-auto flex justify-between'>
          <div className='pt-6'>
            <h1 className='font-poppins text-[72px] font-medium text-neutral-07'>Simply Unique<span className='font-poppins text-[72px] font-medium text-neutral-04'>/</span> Simply Better<span className='font-poppins text-[72px] font-medium text-neutral-04'>.</span></h1>
          </div>
          <div className='m-auto'> 
            <p className='font-inter text-base font-normal text-neutral-04'><span className='font-inter font-semibold text-base text-neutral-05'>3legant</span> is a gift & decorations store based in HCMC, Vietnam. Est since 2019. </p>
          </div>
        </div>
        
        
      </div>
    </section>
  );
}

export default Hero;