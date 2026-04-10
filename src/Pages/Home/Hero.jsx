import React from 'react';
import img from '../../../src/assets/hero_img.jpg'

const Hero = () => {
  return (
    <div className='bg-orange-100 flex justify-between items-center py-20 px-10 gap-5 w-[80vw] mx-auto rounded-2xl my-10'>
      <div className='space-y-10'>
        <h2 className='font-bold text-6xl'>Books to freshen up <br /> your bookself</h2>
        <button className='btn bg-green-600 text-white'>View the list </button>
      </div>
      <div>
      <img className='w-[80%]' src={img} alt="" />
      </div>
    </div>
  );
};

export default Hero;