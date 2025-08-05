import React from "react";
import { assets } from "../assets/assets";

const Navbar = ({ setToken }) => {
  return (
    <div className="py-5 px-5 md:px-7 flex items-center justify-between">
      <div className="flex flex-row items-center gap-1 md:gap-2">
        <img src={assets.logo} alt="logo image" />
        <p className="font-bold text-xl md:text-2xl ">StyleStreet</p>
      </div>
      <div>
        <button onClick={() => setToken('')} className="px-4 md:px-5 py-2 bg-brand-400 text-white font-semibold sm:text-lg text-sm rounded-full cursor-pointer active:bg-brand-500">
          Log Out
        </button>
      </div>
    </div>
  );
};

export default Navbar;
