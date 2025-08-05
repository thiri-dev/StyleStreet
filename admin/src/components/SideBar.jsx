import React from "react";
import { NavLink } from "react-router-dom";
import { CirclePlus, List, ListOrdered } from "lucide-react";

const SideBar = () => {
  return (
    <div className="border-r-2 border-brand-400 min-h-screen px-3 py-5 w-[80px] sm:w-[210px] transition-all duration-300">
      <div className="flex flex-col items-center sm:items-start gap-3">
        <NavLink
          to={"/add"}
          className="group flex items-center gap-2 border border-brand-400 rounded-full px-2 py-2 w-full hover:bg-brand-400 shadow-sm"
        >
          <CirclePlus className="icon w-7 h-7 text-brand-500 group-hover:text-white" />
          <p className="hidden sm:block font-semibold text-lg text-brand-500 group-hover:text-white">
            Add Items
          </p>
        </NavLink>
        <NavLink
          to={"/list"}
          className="group flex items-center gap-2 border border-brand-400 rounded-full px-2 py-2 hover:bg-brand-400 w-full shadow-sm"
        >
          <List className="icon w-7 h-7 text-brand-500 group-hover:text-white" />
          <p className="hidden sm:block font-semibold text-lg text-brand-500 group-hover:text-white">
            All Products
          </p>
        </NavLink>
        <NavLink
          to={"/orders"}
          className="group flex items-center gap-2 border border-brand-400 rounded-full px-2 py-2 hover:bg-brand-400 w-full shadow-sm"
        >
          <ListOrdered className="icon w-7 h-7 text-brand-500 group-hover:text-white" />
          <p className="hidden sm:block font-semibold text-lg text-brand-500 group-hover:text-white">
            Orders
          </p>
        </NavLink>
      </div>
    </div>
  );
};

export default SideBar;
