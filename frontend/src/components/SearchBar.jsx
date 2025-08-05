import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { Search, X } from "lucide-react";
import { useLocation } from "react-router-dom";

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } =
    useContext(ShopContext);
  const [visible, setVisible] = useState(false);
  
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.includes('collections')) {
      setVisible(true); 
    } else {
      setVisible(false);
    }
  }, [location]);
  

  return showSearch && visible ? (
    <div className="border-t border-b flex items-center justify-center text-center bg-brand-300">
      <div className="inline-flex items-center justify-center border border-brand-500 px-5 py-2 my-5 mx-3 rounded-full">
        <input value={search} onChange={(e) => setSearch(e.target.value)} type="text" className="outline-none" placeholder="Search"/>
        <Search className="w-6 h-6 text-brand-500"/>
      </div>
      <X onClick={() => setShowSearch(false)} className="w-6 h-6 text-brand-500 cursor-pointer" />
    </div>
  ) : null;
};

export default SearchBar;
