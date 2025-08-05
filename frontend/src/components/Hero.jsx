import React from "react";
import { assets } from "../assets/frontend-assets/assets";
import { DiamondPercent } from 'lucide-react';

const Hero = () => {
  return (
    <section className="overflow-hidden bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 gap-10 grid grid-cols-1 md:grid-cols-2 items-center">
        <div>
          <h1 className="text-2xl md:text-4xl lg:text-5xl mb-5 lg:mb-8 font-bold text-brand-500 font-sans tracking-wider">Step into Style: Your Ultimate Fashion Destination</h1>
          <p className="text-lg lg:text-2xl max-w-md font-semibold">More Than a Fashion. A Statement of Vision, Attitude, and Identity</p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="bg-brand-400 hover:bg-brand-500 px-8 py-3 text-white transition-all duration-300 cursor-pointer">
              SHOP NEW ARRIVALS
            </button>
            <button className="border border-black px-8 py-3 hover:bg-black hover:text-white transition-colors">
              LOOKBOOK
            </button>
          </div>
          
        </div>

        <div>
          <img src={assets.hero_img} alt="" />
        </div> 
      </div>
    </section>
  );
};

export default Hero;
